"""
Snack Check: Python server (Flask).

Front end: static/ (HTML + JavaScript). This file serves it and runs the API:
  GET  /api/status        is the app on, is AI set up, list date, daily use
  POST /api/ai            sends a product photo/name to DeepSeek and returns its answer
  POST /api/admin         owner PIN: pause / turn on the app for everyone
  POST /api/admin/list    owner PIN: save an updated boycott list (or reset to built-in)
  GET  /data.js           built-in data, plus the owner's updated boycott list if saved

Settings go in a .env file next to this one (see .env.example):
  DEEPSEEK_API_KEY   your DeepSeek key (stays on the server, never sent to phones)
  ADMIN_PIN          6+ digit owner PIN
  DAILY_CAP          max AI checks per day for everyone (default 150)
  MODEL              optional, default deepseek-flash
"""
import hashlib
import hmac
import json
import os
import re
import threading
import time
from datetime import datetime, timedelta, timezone
from urllib.parse import urlparse

import requests
from flask import Flask, Response, jsonify, request, send_from_directory

BASE = os.path.dirname(os.path.abspath(__file__))
STATIC = os.path.join(BASE, "static")


def load_env_file():
    path = os.path.join(BASE, ".env")
    if not os.path.exists(path):
        return
    with open(path, encoding="utf-8") as f:
        for line in f:
            line = line.strip()
            if not line or line.startswith("#") or "=" not in line:
                continue
            k, v = line.split("=", 1)
            os.environ.setdefault(k.strip(), v.strip().strip('"').strip("'"))


load_env_file()
DEEPSEEK_URL = os.environ.get("DEEPSEEK_URL", "https://api.deepseek.com/chat/completions")

app = Flask(__name__, static_folder=None)
app.config["MAX_CONTENT_LENGTH"] = 8 * 1024 * 1024
lock = threading.Lock()
hits = {}

# ---------- built-in list info (read from static/data.js) ----------
with open(os.path.join(STATIC, "data.js"), encoding="utf-8") as f:
    DATA_JS = f.read()
BUILT_LIST_DATE = (re.search(r'SC_LIST_DATE\s*=\s*"([^"]+)"', DATA_JS) or [None, ""])[1]
_src_block = DATA_JS[DATA_JS.find("SC_SOURCES"):DATA_JS.find("SC_BOYCOTT")]
BUILT_SOURCE_KEYS = set(re.findall(r"^\s{2}([A-Za-z0-9_]+):\s*\{", _src_block, re.M))


# ---------- storage ----------
# Local PC: storage/ folder. Vercel: Upstash Redis if connected (KV_REST_API_URL + KV_REST_API_TOKEN,
# or UPSTASH_REDIS_REST_URL + UPSTASH_REDIS_REST_TOKEN), otherwise /tmp (works, but resets often).
KV_URL = (os.environ.get("KV_REST_API_URL") or os.environ.get("UPSTASH_REDIS_REST_URL") or "").rstrip("/")
KV_TOKEN = os.environ.get("KV_REST_API_TOKEN") or os.environ.get("UPSTASH_REDIS_REST_TOKEN") or ""
REDIS_URL = os.environ.get("REDIS_URL") or os.environ.get("KV_URL") or ""
ON_VERCEL = bool(os.environ.get("VERCEL"))
_redis = None


def rds():
    """Redis Cloud / any redis:// URL (Vercel's Redis integration sets REDIS_URL)."""
    global _redis
    if _redis is None:
        import redis
        _redis = redis.Redis.from_url(REDIS_URL, socket_timeout=8, socket_connect_timeout=8, decode_responses=True)
    return _redis
STORE_DIR = "/tmp/snackcheck" if ON_VERCEL else os.path.join(BASE, "storage")


def store_mode():
    return "redis" if (KV_URL and KV_TOKEN) or REDIS_URL else ("temporary" if ON_VERCEL else "file")


def store_get(name, default):
    if REDIS_URL and not (KV_URL and KV_TOKEN):
        try:
            val = rds().get("snackcheck:" + name)
            return json.loads(val) if val else default
        except Exception:
            return default
    if KV_URL and KV_TOKEN:
        try:
            r = requests.post(KV_URL, json=["GET", "snackcheck:" + name],
                              headers={"Authorization": "Bearer " + KV_TOKEN}, timeout=8)
            val = r.json().get("result")
            return json.loads(val) if val else default
        except (requests.RequestException, ValueError, TypeError):
            return default
    try:
        with open(os.path.join(STORE_DIR, name + ".json"), encoding="utf-8") as f:
            return json.load(f)
    except (OSError, ValueError):
        return default


def store_set(name, value):
    if REDIS_URL and not (KV_URL and KV_TOKEN):
        rds().set("snackcheck:" + name, json.dumps(value))
        return
    if KV_URL and KV_TOKEN:
        requests.post(KV_URL, json=["SET", "snackcheck:" + name, json.dumps(value)],
                      headers={"Authorization": "Bearer " + KV_TOKEN}, timeout=8).raise_for_status()
        return
    os.makedirs(STORE_DIR, exist_ok=True)
    path = os.path.join(STORE_DIR, name + ".json")
    tmp = path + ".tmp"
    with open(tmp, "w", encoding="utf-8") as f:
        json.dump(value, f)
    os.replace(tmp, path)


def load_state():
    return store_get("state", {})


def save_state(s):
    store_set("state", s)


def today():
    return datetime.now(timezone.utc).strftime("%Y-%m-%d")


def is_open(s):
    if s.get("open") in ("yes", "no"):
        return s["open"] == "yes"
    return os.environ.get("APP_OPEN", "yes").lower() != "no"


def cap():
    try:
        return max(0, int(os.environ.get("DAILY_CAP", "150")))
    except ValueError:
        return 150


def used(s):
    return int(s.get("count", {}).get(today(), 0))


def j(obj, status=200):
    r = jsonify(obj)
    r.status_code = status
    r.headers["Cache-Control"] = "no-store"
    return r


def same_origin():
    o = request.headers.get("Origin")
    return not o or urlparse(o).netloc == request.host


def client_ip():
    fwd = request.headers.get("X-Forwarded-For", "")
    return fwd.split(",")[0].strip() if fwd else (request.remote_addr or "x")


def too_fast(limit=None, kind="ai"):
    if limit is None:
        try:
            limit = max(1, int(os.environ.get("RATE_PER_MIN", "10")))
        except ValueError:
            limit = 10
    ip, now = kind + ":" + client_ip(), time.time()
    with lock:
        arr = [t for t in hits.get(ip, []) if now - t < 60] + [now]
        hits[ip] = arr
        if len(hits) > 5000:
            hits.clear()
    return len(arr) > limit


# ---------- API ----------
@app.get("/api/status")
def status():
    s = load_state()
    saved = s.get("boycott")
    return j({"listDate": saved["updated"] if saved else BUILT_LIST_DATE, "open": is_open(s),
              "ai": bool(os.environ.get("DEEPSEEK_API_KEY")), "web": False,
              "used": used(s), "cap": cap(), "switch": True, "storage": store_mode()})


@app.post("/api/ai")
def ai():
    if not same_origin():
        return j({"error": "Forbidden"}, 403)
    s = load_state()
    if not is_open(s) and not is_owner():
        return j({"paused": True, "error": "Paused"}, 403)
    key = os.environ.get("DEEPSEEK_API_KEY")
    if not key:
        return j({"error": "AI key not set up"}, 503)
    if too_fast():
        return j({"error": "Too many checks, wait a minute"}, 429)
    if used(s) >= cap():
        return j({"cap": True, "error": "Daily limit reached"}, 429)
    b = request.get_json(silent=True) or {}
    if b.get("web"):
        return j({"error": "Live web search isn't available with this AI"}, 400)
    content = b.get("content") if isinstance(b.get("content"), list) else []
    content = content[:3]
    text_len = img_len = 0
    parts = []
    for c in content:
        if not isinstance(c, dict):
            return j({"error": "Bad request"}, 400)
        if c.get("type") == "text" and isinstance(c.get("text"), str):
            text_len += len(c["text"])
            parts.append({"type": "text", "text": c["text"]})
        elif c.get("type") == "image" and isinstance(c.get("source"), dict):
            src = c["source"]
            mt, data = src.get("media_type", ""), src.get("data")
            if src.get("type") != "base64" or not re.fullmatch(r"image/(jpeg|png|webp)", mt or "") or not isinstance(data, str):
                return j({"error": "Bad request"}, 400)
            img_len += len(data)
            parts.append({"type": "image_url", "image_url": {"url": f"data:{mt};base64,{data}"}})
        else:
            return j({"error": "Bad request"}, 400)
    if not parts or text_len > 12000 or img_len > 6_000_000:
        return j({"error": "Request too large"}, 413)
    try:
        max_tok = min(2000, max(5, int(b.get("max_tokens") or 1500)))
    except (TypeError, ValueError):
        max_tok = 1500
    wants_json = any(p_.get("type") == "text" and "json" in p_["text"].lower() for p_ in parts)

    def call(json_mode):
        body = {"model": os.environ.get("MODEL", "deepseek-flash"), "max_tokens": max(max_tok, 2500),
                "stream": False, "thinking": {"type": "disabled"},
                "messages": [{"role": "user", "content": parts}]}
        if json_mode:
            body["response_format"] = {"type": "json_object"}
        rr = requests.post(DEEPSEEK_URL, timeout=90, json=body,
                           headers={"Authorization": "Bearer " + key, "Content-Type": "application/json"})
        try:
            dd = rr.json()
        except ValueError:
            dd = {}
        try:
            tt = (dd["choices"][0]["message"]["content"] or "").strip()
        except (KeyError, IndexError, TypeError):
            tt = ""
        return rr, dd, tt

    try:
        r, data, text = call(wants_json)
        # JSON mode can come back blank (DeepSeek known issue) or be refused: retry once without it
        if wants_json and (r.status_code == 400 or (r.ok and not text)):
            r, data, text = call(False)
    except requests.RequestException:
        return j({"error": "AI error"}, 502)
    if not r.ok:
        msg = str((data.get("error") or {}).get("message", "")) if isinstance(data.get("error"), dict) else ""
        if r.status_code == 402 or re.search(r"credit|billing|balance", msg, re.I):
            return j({"error": "The owner's AI credit has run out"}, 502)
        if r.status_code == 429:
            return j({"error": "Too many checks, wait a minute"}, 429)
        return j({"error": "AI error"}, 502)
    if not text:
        return j({"error": "AI returned an empty answer"}, 502)
    with lock:
        s = load_state()
        counts = {k: v for k, v in s.get("count", {}).items() if k >= (datetime.now(timezone.utc) - timedelta(days=2)).strftime("%Y-%m-%d")}
        counts[today()] = counts.get(today(), 0) + 1
        s["count"] = counts
        save_state(s)
    return j({"text": text})


def check_pin(pin):
    real = os.environ.get("ADMIN_PIN")
    if not real:
        return "Set ADMIN_PIN in the .env file first"
    if len(real) < 6 or real == "choose-your-own-6-digit-pin" or (ON_VERCEL and real == "482913"):
        return "Owner PIN is the example one or too short. Set your own 6+ digit ADMIN_PIN"
    hour = "f:" + datetime.now(timezone.utc).strftime("%Y-%m-%dT%H")
    ipk = hour + "|" + client_ip()[:64]
    with lock:
        s = load_state()
        fails = {k: v for k, v in (s.get("fails") or {}).items() if isinstance(k, str) and k.startswith(hour)}
        # 8 wrong PINs per phone/network per hour, 40 in total per hour
        if fails.get(ipk, 0) >= 8 or sum(fails.values()) >= 40:
            return "Too many wrong PINs. Try again in an hour."
        if not hmac.compare_digest(str(pin or "").encode(), real.encode()):
            fails[ipk] = fails.get(ipk, 0) + 1
            s["fails"] = fails
            save_state(s)
            return "Wrong PIN"
    return ""


# ---------- owner login: a signed token that expires, so the PIN isn't sent every time ----------
TOKEN_HOURS = 12


def _token_key():
    # mixes in server-only secrets, so a leaked token can't be used to guess the PIN offline
    parts = [os.environ.get("ADMIN_PIN") or "", os.environ.get("DEEPSEEK_API_KEY") or "", os.environ.get("OWNER_SECRET") or ""]
    return hashlib.sha256(("snackcheck-owner|" + "|".join(parts)).encode()).digest()


def make_token():
    exp = str(int(time.time()) + TOKEN_HOURS * 3600)
    return exp + "." + hmac.new(_token_key(), exp.encode(), hashlib.sha256).hexdigest()


def token_ok(tok):
    if not os.environ.get("ADMIN_PIN") or not isinstance(tok, str) or len(tok) > 120 or "." not in tok:
        return False
    exp, sig = tok.split(".", 1)
    if not exp.isdigit() or int(exp) < time.time() or int(exp) > time.time() + TOKEN_HOURS * 3600 + 60:
        return False
    good = hmac.new(_token_key(), exp.encode(), hashlib.sha256).hexdigest()
    return hmac.compare_digest(sig.encode(), good.encode())


def is_owner():
    return token_ok(request.headers.get("X-Owner-Token", ""))


def owner_auth(b):
    """Owner actions need a valid login token, or the PIN itself."""
    if is_owner():
        return ""
    if not b.get("pin"):
        return "Owner login expired. Log in again."
    return check_pin(b.get("pin"))


def auth_fail(bad):
    code = 401 if bad in ("Wrong PIN", "Owner login expired. Log in again.") else 429 if bad.startswith("Too many") else 503
    return j({"error": bad}, code)


@app.post("/api/admin/login")
def admin_login():
    if not same_origin():
        return j({"error": "Forbidden"}, 403)
    b = request.get_json(silent=True) or {}
    bad = check_pin(b.get("pin"))
    if bad:
        return auth_fail(bad)
    return j({"token": make_token(), "hours": TOKEN_HOURS, "open": is_open(load_state())})


@app.get("/api/admin/check")
def admin_check():
    return j({"owner": is_owner()})


# While paused, every public API is closed. Only status, the owner's own endpoints, and a valid owner token get through.
@app.before_request
def pause_gate():
    p = request.path
    if not p.startswith("/api/") or p.startswith("/api/admin") or p == "/api/status":
        return None
    if is_owner() or is_open(load_state()):
        return None
    return j({"paused": True, "error": "Paused"}, 403)


@app.post("/api/admin")
def admin():
    if not same_origin():
        return j({"error": "Forbidden"}, 403)
    b = request.get_json(silent=True) or {}
    bad = owner_auth(b)
    if bad:
        return auth_fail(bad)
    with lock:
        s = load_state()
        s["open"] = "yes" if b.get("open") else "no"
        save_state(s)
    return j({"open": bool(b.get("open"))})


def _str(v, mx):
    return isinstance(v, str) and 0 < len(v.strip()) and len(v) <= mx


def valid_list(L):
    if not isinstance(L, dict):
        return "Not a list"
    upd = L.get("updated") or ""
    if not re.fullmatch(r"\d{4}-\d{2}-\d{2}", upd):
        return '"updated" must be a date like 2027-02-14'
    try:
        if datetime.strptime(upd, "%Y-%m-%d").replace(tzinfo=timezone.utc) > datetime.now(timezone.utc) + timedelta(days=1):
            return '"updated" can\'t be in the future'
    except ValueError:
        return '"updated" must be a real date'
    srcs = L.get("sources") or {}
    if not isinstance(srcs, dict):
        return '"sources" must be an object'
    for k, s in srcs.items():
        if not re.fullmatch(r"[A-Za-z0-9_]{1,30}", k):
            return "Bad source key: " + k
        if not isinstance(s, dict) or not _str(s.get("name"), 200) or not _str(s.get("date"), 80) \
                or not re.fullmatch(r'https://[^\s"<>]{3,500}', s.get("url") or ""):
            return f"Source {k} needs name, https url and date"
    keys = BUILT_SOURCE_KEYS | set(srcs)
    ents = L.get("entries")
    if not isinstance(ents, list) or not 1 <= len(ents) <= 400:
        return '"entries" must be a list (1 to 400)'
    for e in ents:
        who = e.get("name") if isinstance(e, dict) and isinstance(e.get("name"), str) else "an entry"
        if not isinstance(e, dict) or not _str(e.get("name"), 80) or not _str(e.get("why"), 240) or e.get("level") not in (0, 1, 2, 3) \
                or (e.get("level") == 0) != (e.get("ended") is True):
            return who + ": needs name, why and level 1, 2 or 3 (or level 0 with ended: true for a boycott that ended)"
        t = e.get("terms")
        if not isinstance(t, list) or not 1 <= len(t) <= 60 or not all(_str(x, 60) for x in t):
            return who + ": terms must be 1 to 60 brand names"
        es = e.get("sources")
        if not isinstance(es, list) or not 1 <= len(es) <= 8:
            return who + ": needs 1 to 8 sources"
        for x in es:
            if not isinstance(x, list) or len(x) < 2 or x[0] not in keys or not _str(x[1], 240):
                return who + ': every source must be ["key", "detail"] with a known key'
        if "note" in e and not (isinstance(e["note"], str) and len(e["note"]) <= 240):
            return who + ": note too long"
    return ""


@app.post("/api/admin/list")
def admin_list():
    if not same_origin():
        return j({"error": "Forbidden"}, 403)
    if (request.content_length or 0) > 300_000:
        return j({"error": "List too large"}, 413)
    b = request.get_json(silent=True) or {}
    bad = owner_auth(b)
    if bad:
        return auth_fail(bad)
    if b.get("reset"):
        with lock:
            s = load_state()
            s.pop("boycott", None)
            save_state(s)
        return j({"ok": True, "updated": BUILT_LIST_DATE, "reset": True})
    L = b.get("list")
    problem = valid_list(L)
    if problem:
        return j({"error": "List not saved. " + problem}, 400)
    clean = {"updated": L["updated"], "sources": L.get("sources") or {},
             "entries": [dict({"name": e["name"], "level": e["level"], "terms": e["terms"], "why": e["why"],
                               "sources": [[x[0], x[1]] for x in e["sources"]]}, **({"note": e["note"]} if e.get("note") else {}),
                              **({"ended": True} if e.get("ended") is True else {}))
                         for e in L["entries"]]}
    with lock:
        s = load_state()
        s["boycott"] = clean
        save_state(s)
    return j({"ok": True, "updated": clean["updated"], "count": len(clean["entries"])})


# ---------- anonymous stats + "Wrong result?" flags ----------
REASONS = {"product": "Wrong product", "numbers": "Wrong nutrition numbers", "halal": "Wrong halal result",
           "boycott": "Wrong boycott result", "swap": "Bad swap", "other": "Something else"}


def clean_dev(v):
    v = str(v or "")
    return v if re.fullmatch(r"[a-f0-9]{16,32}", v) else ""


def clip(v, n):
    return re.sub(r"\s+", " ", str(v or "")).strip()[:n]


@app.post("/api/event")
def event():
    if not same_origin():
        return j({"error": "Forbidden"}, 403)
    if too_fast(60, "ev"):
        return j({"ok": False}, 429)
    b = request.get_json(silent=True) or {}
    dev, name = clean_dev(b.get("device")), clip(b.get("name"), 80)
    if not dev:
        return j({"error": "Bad request"}, 400)
    d = today()
    with lock:
        s = load_state()
        st = s.setdefault("stats", {})
        days = st.setdefault("days", {})
        day = days.setdefault(d, {"scans": 0, "devices": []})
        day["scans"] += 1
        if dev not in day["devices"] and len(day["devices"]) < 5000:
            day["devices"].append(dev)
        for k in sorted(days)[:-30]:
            del days[k]
        devs = st.setdefault("devs", {})
        if dev in devs:
            devs[dev][1] = d
        elif len(devs) < 20000:
            devs[dev] = [d, d]
        if name:
            top = st.setdefault("top", {})
            key = name.lower()
            top[key] = top.get(key, 0) + 1
            if len(top) > 600:
                st["top"] = dict(sorted(top.items(), key=lambda kv: -kv[1])[:400])
        save_state(s)
    return j({"ok": True})


@app.post("/api/flag")
def flag():
    if not same_origin():
        return j({"error": "Forbidden"}, 403)
    if too_fast(6, "flag"):
        return j({"error": "Too many reports, wait a minute"}, 429)
    b = request.get_json(silent=True) or {}
    reason = b.get("reason") if b.get("reason") in REASONS else "other"
    p = b.get("product") if isinstance(b.get("product"), dict) else {}
    item = {"key": clip(p.get("key"), 100), "id": os.urandom(6).hex(), "at": datetime.now(timezone.utc).strftime("%Y-%m-%d %H:%M"),
            "reason": reason, "note": clip(b.get("note"), 240), "device": clean_dev(b.get("device"))[:6],
            "name": clip(p.get("name"), 80), "brand": clip(p.get("brand"), 60), "barcode": clip(p.get("barcode"), 20),
            "source": clip(p.get("source"), 20), "score": clip(p.get("score"), 8), "halal": clip(p.get("halal"), 30),
            "boycott": clip(p.get("boycott"), 30)}
    with lock:
        s = load_state()
        fl = s.setdefault("flags", [])
        fl.insert(0, item)
        s["flags"] = fl[:300]
        save_state(s)
    return j({"ok": True})


@app.post("/api/admin/stats")
def admin_stats():
    if not same_origin():
        return j({"error": "Forbidden"}, 403)
    b = request.get_json(silent=True) or {}
    bad = owner_auth(b)
    if bad:
        return auth_fail(bad)
    with lock:
        s = load_state()
        if b.get("resolve"):
            s["flags"] = [f for f in s.get("flags", []) if f.get("id") != b["resolve"]]
            save_state(s)
    st = s.get("stats", {})
    pdb = load_products()
    days, devs = st.get("days", {}), st.get("devs", {})
    now = datetime.now(timezone.utc)
    last7 = []
    for i in range(6, -1, -1):
        d = (now - timedelta(days=i)).strftime("%Y-%m-%d")
        day = days.get(d, {})
        last7.append({"date": d, "scans": day.get("scans", 0), "users": len(day.get("devices", []))})
    top = sorted(st.get("top", {}).items(), key=lambda kv: -kv[1])[:10]
    return j({"users": len(devs), "returning": sum(1 for f, l in devs.values() if l > f),
              "scans7": sum(x["scans"] for x in last7), "today": last7[-1], "last7": last7,
              "top": [{"name": k, "count": v} for k, v in top],
              "flags": [dict(f, reasonText=REASONS.get(f.get("reason"), "Something else")) for f in s.get("flags", [])[:100]],
              "flagCount": len(s.get("flags", [])), "aiUsedToday": used(s), "cap": cap(),
              "products": len(pdb["items"]), "verified": sum(1 for r in pdb["items"].values() if r.get("verified"))})


# ---------- Snack Check product database ----------
RANK = {"knowledge": 1, "label": 3, "database": 3, "owner": 4}
LANGS = ("en", "ar", "ms")   # replaced by every offered language further down
plock = threading.Lock()


def load_products():
    return store_get("products", {"items": {}, "alias": {}})


def save_products(db):
    store_set("products", db)


def norm(q):
    q = re.sub(r"[\W_]+", " ", str(q or "").lower(), flags=re.U).strip()
    return q[:80]


def nval(v, lo=0, hi=1000):
    try:
        v = float(v)
    except (TypeError, ValueError):
        return None
    return round(v, 2) if lo <= v <= hi else None


def clean_product(p):
    if not isinstance(p, dict):
        return None
    name = clip(p.get("name"), 90)
    if not name:
        return None
    per = p.get("per100") if isinstance(p.get("per100"), dict) else {}
    out = {"name": name, "brand": clip(p.get("brand"), 60), "parentCompany": clip(p.get("parentCompany"), 80),
           "isDrink": bool(p.get("isDrink")), "serving": nval(p.get("serving"), 0, 5000), "pack": nval(p.get("pack"), 0, 5000),
           "portionType": p.get("portionType") if p.get("portionType") in ("pack", "serving") else None,
           "per100": {k: nval(per.get(k), 0, 1000) for k in ("kcal", "sugar", "fat", "sat", "salt", "fibre", "protein")},
           "ingredients": str(p.get("ingredients") or "")[:1500],
           "additives": [a for a in (str(x)[:10] for x in (p.get("additives") or [])[:30]) if re.fullmatch(r"[Ee]\d{3,4}[a-zA-Z]?", a)],
           "caffeine": nval(p.get("caffeine"), 0, 1000),
           "halalLogoSeen": p.get("halalLogoSeen") if p.get("halalLogoSeen") in (True, False) else None,
           "halalLabel": p.get("halalLabel") if p.get("halalLabel") in (True, False) else None,
           "confidence": p.get("confidence") if p.get("confidence") in ("high", "medium", "low") else None,
           "wholeFood": bool(p.get("wholeFood")),
           "origin": p.get("origin") if p.get("origin") in RANK else "knowledge"}
    text = {}
    for lang, tx in (p.get("text") or {}).items() if isinstance(p.get("text"), dict) else []:
        if lang in LANGS and isinstance(tx, dict):
            sw = tx.get("swap") if isinstance(tx.get("swap"), dict) else None
            text[lang] = {"plain": clip(tx.get("plain"), 200),
                          "swap": {"name": clip(sw.get("name"), 60), "why": clip(sw.get("why"), 140)} if sw and clip(sw.get("name"), 60) else None}
    out["text"] = text
    return out


def resolve(db, barcode="", q="", key=""):
    if key and key in db["items"]:
        return key
    if barcode and re.fullmatch(r"\d{8,14}", barcode) and "b:" + barcode in db["items"]:
        return "b:" + barcode
    if q:
        k = db["alias"].get("n:" + norm(q))
        if k in db["items"]:
            return k
        if "n:" + norm(q) in db["items"]:
            return "n:" + norm(q)
    return ""


def put_record(db, key, rec, aliases):
    db["items"][key] = rec
    for a in aliases:
        a = norm(a)
        if a:
            db["alias"]["n:" + a] = key
    if len(db["items"]) > 20000:
        for k in list(db["items"])[:1000]:
            db["items"].pop(k, None)
    if len(db["alias"]) > 60000:
        for k in list(db["alias"])[:5000]:
            db["alias"].pop(k, None)


@app.get("/api/product")
def product_get():
    a = request.args
    db = load_products()
    k = resolve(db, a.get("barcode", ""), a.get("q", ""), a.get("key", ""))
    if not k:
        return j({"product": None})   # not in our database yet (normal, not an error)
    return j({"key": k, "product": db["items"][k]})


@app.post("/api/product")
def product_save():
    if not same_origin():
        return j({"error": "Forbidden"}, 403)
    if too_fast(30, "prod"):
        return j({"error": "Too many saves"}, 429)
    if (request.content_length or 0) > 60000:
        return j({"error": "Too large"}, 413)
    b = request.get_json(silent=True) or {}
    rec = clean_product(b.get("product"))
    if not rec or rec["origin"] == "owner":
        return j({"error": "Bad request"}, 400)
    if sum(1 for v in rec["per100"].values() if v is not None) < 3:
        return j({"error": "Not enough data"}, 400)
    bc = str(b.get("barcode") or "")
    key = "b:" + bc if re.fullmatch(r"\d{8,14}", bc) else "n:" + norm(rec["name"])
    if bc and re.fullmatch(r"\d{8,14}", bc):
        rec["barcode"] = bc
    aliases = [str(x) for x in (b.get("aliases") or [])[:3]] + [rec["name"], (rec["brand"] + " " + rec["name"]).strip()]
    with plock:
        db = load_products()
        old = db["items"].get(key)
        if old:
            text = dict(old.get("text") or {})
            text.update({k: v for k, v in rec["text"].items() if v.get("plain") or v.get("swap")})
            if not old.get("verified") and RANK[rec["origin"]] > RANK.get(old.get("origin"), 0):
                rec["text"] = text
                rec["updated"] = today()
                put_record(db, key, rec, aliases)
            else:
                old["text"] = text
                if not old.get("parentCompany") and rec.get("parentCompany"):
                    old["parentCompany"] = rec["parentCompany"]
                put_record(db, key, old, aliases)
        else:
            rec["updated"] = today()
            put_record(db, key, rec, aliases)
        save_products(db)
    return j({"ok": True, "key": key})


UPC_URL = os.environ.get("UPC_URL", "https://api.upcitemdb.com/prod/trial/lookup")
upc_lock = threading.Lock()


@app.get("/api/upc")
def upc_lookup():
    """Name for a barcode that Open Food Facts doesn't know (UPCitemdb free tier). Cached, so each code is asked once."""
    code = str(request.args.get("code") or "")
    if not re.fullmatch(r"\d{8,14}", code):
        return j({"error": "Bad barcode"}, 400)
    if too_fast(20, "upc"):
        return j({"error": "Too fast"}, 429)
    with upc_lock:
        cache = store_get("upc", {})
    hit = cache.get(code)
    if hit and (hit.get("name") or time.time() - hit.get("ts", 0) < 7 * 86400):
        return j({"name": hit.get("name", ""), "brand": hit.get("brand", "")})
    name = brand = ""
    try:
        r = requests.get(UPC_URL, params={"upc": code}, timeout=5, headers={"Accept": "application/json", "User-Agent": "SnackCheck/1.0"})
        if r.status_code == 429:
            return j({"name": "", "brand": ""})   # daily free limit used up: don't cache
        if r.ok:
            items = (r.json() or {}).get("items") or []
            if items and isinstance(items[0], dict):
                name = re.sub(r"\s+", " ", str(items[0].get("title") or "")).strip()[:90]
                brand = re.sub(r"\s+", " ", str(items[0].get("brand") or "")).strip()[:60]
    except (requests.RequestException, ValueError):
        return j({"name": "", "brand": ""})
    with upc_lock:
        cache = store_get("upc", {})
        cache[code] = {"name": name, "brand": brand, "ts": int(time.time())}
        if len(cache) > 8000:
            for k in list(cache)[:1000]:
                cache.pop(k, None)
        store_set("upc", cache)
    return j({"name": name, "brand": brand})


# ---------- every other language: translated once by the AI, cached for everyone ----------
def _load_lang_codes():
    try:
        with open(os.path.join(STATIC, "langs.js"), encoding="utf-8") as f:
            return tuple(re.findall(r"\['([a-z]{2,3}(?:-[A-Z]{2})?)',", f.read()))
    except OSError:
        return ("en", "ar", "ms")


def _load_lang_source():
    try:
        with open(os.path.join(STATIC, "lang-source.json"), encoding="utf-8") as f:
            src = json.load(f)
    except (OSError, ValueError):
        return []
    parts, cur, size = [], [], 0
    for k, v in src.items():   # split into parts of about 2,500 characters, in file order
        if cur and size + len(v) > 2500:
            parts.append(cur)
            cur, size = [], 0
        cur.append((k, v))
        size += len(v)
    if cur:
        parts.append(cur)
    return parts


LANG_CODES = _load_lang_codes()
HAND_LANGS = ("en", "ar", "ms")
LANGS = LANG_CODES   # saved product texts can be in any offered language
LANG_PARTS = _load_lang_source()
LANG_NAMES = {}
try:
    with open(os.path.join(STATIC, "langs.js"), encoding="utf-8") as _f:
        for _c, _n in re.findall(r"\['([a-z]{2,3}(?:-[A-Z]{2})?)', '([^']+)'", _f.read()):
            LANG_NAMES[_c] = _n
except OSError:
    pass
LANG_GEN_PER_DAY = int(os.environ.get("LANG_GEN_PER_DAY", "120"))
PH = re.compile(r"\{\w+\}")
TAG = re.compile(r"<[^>]*>")


def _good_translation(src, tr):
    if not isinstance(tr, str) or not tr.strip() or len(tr) > len(src) * 4 + 60:
        return False
    if sorted(PH.findall(src)) != sorted(PH.findall(tr)):
        return False
    if sorted(TAG.findall(src)) != sorted(TAG.findall(tr)) or tr.count("<") != src.count("<") or tr.count(">") != src.count(">"):
        return False
    return True


def _translate_part(code, part):
    key = os.environ.get("DEEPSEEK_API_KEY")
    if not key:
        return None, "AI key not set up"
    src = dict(part)
    prompt = (f"Translate the values of this JSON object from English into {LANG_NAMES.get(code, code)} ({code}). "
              "It is the interface of Snack Check, a phone app that checks snacks and drinks for health, halal and boycott, used by kids, teens and parents. "
              "Rules: keep every key exactly as it is; keep {placeholders} like {n} or {age} exactly, untranslated; keep HTML tags exactly; "
              "keep emoji, numbers, units (g, ml, mg, kcal, %), E-numbers, brand and product names, and the names Snack Check, BDS, EFSA, WHO, IARC, JECFA, FDA, PKU, Open Food Facts as they are; "
              "use simple, friendly words a 12-year-old understands; keep the meaning exact, especially health and safety warnings; keep it about as short as the English. "
              "Return ONLY the JSON object.\n\n" + json.dumps(src, ensure_ascii=False))
    body = {"model": os.environ.get("MODEL", "deepseek-flash"), "max_tokens": 8000, "stream": False,
            "thinking": {"type": "disabled"}, "response_format": {"type": "json_object"},
            "messages": [{"role": "user", "content": prompt}]}
    try:
        r = requests.post(DEEPSEEK_URL, timeout=120, json=body,
                          headers={"Authorization": "Bearer " + key, "Content-Type": "application/json"})
        txt = (r.json()["choices"][0]["message"]["content"] or "").strip()
        txt = re.sub(r"^```(?:json)?|```$", "", txt).strip()
        out = json.loads(txt)
    except (requests.RequestException, ValueError, KeyError, IndexError, TypeError):
        return None, "AI error"
    if not isinstance(out, dict):
        return None, "AI error"
    good = {k: out[k].strip() for k, v in src.items() if _good_translation(v, out.get(k))}
    if len(good) < len(src) * 0.6:   # mostly failed: don't cache, let the next visit try again
        return None, "AI error"
    return good, ""


@app.get("/api/lang")
def lang_pack():
    code = str(request.args.get("code") or "")
    try:
        n = int(request.args.get("part", "0"))
    except ValueError:
        return j({"error": "Bad part"}, 400)
    if code not in LANG_CODES or code in HAND_LANGS:
        return j({"error": "Unknown language"}, 400)
    if not LANG_PARTS or not 0 <= n < len(LANG_PARTS):
        return j({"error": "Bad part"}, 400)
    part = LANG_PARTS[n]
    h = hashlib.sha256(json.dumps(part, ensure_ascii=False).encode()).hexdigest()[:12]
    name = f"lang-{code}-{n}-{h}"
    hit = store_get(name, None)
    if isinstance(hit, dict):
        return j({"parts": len(LANG_PARTS), "t": hit})
    if too_fast(40, "lang"):
        return j({"error": "Too fast"}, 429)
    with lock:
        s = load_state()
        g = s.get("langgen", {})
        if g.get("day") != today():
            g = {"day": today(), "n": 0}
        if g["n"] >= LANG_GEN_PER_DAY:
            return j({"error": "Translation limit for today reached"}, 429)
        g["n"] += 1
        s["langgen"] = g
        save_state(s)
    good, err = _translate_part(code, part)
    if good is None:
        return j({"error": err}, 502)
    store_set(name, good)
    return j({"parts": len(LANG_PARTS), "t": good})


@app.post("/api/admin/product")
def admin_product():
    if not same_origin():
        return j({"error": "Forbidden"}, 403)
    b = request.get_json(silent=True) or {}
    bad = owner_auth(b)
    if bad:
        return auth_fail(bad)
    p = b.get("product") if isinstance(b.get("product"), dict) else {}
    p["origin"] = "owner"
    rec = clean_product(p)
    if not rec:
        return j({"error": "Product needs a name"}, 400)
    cert = b.get("certified")
    if cert:
        by, url = clip(cert.get("by"), 60), str(cert.get("url") or "").strip()
        if not by:
            return j({"error": "Certificate needs who certified it"}, 400)
        if url and not re.fullmatch(r'https://[^\s"<>]{3,300}', url):
            return j({"error": "Certificate link must start with https://"}, 400)
        rec["certified"] = {"by": by, "url": url}
    bc = str(b.get("barcode") or "").strip()
    with plock:
        db = load_products()
        key = b.get("key") if b.get("key") in db["items"] else ("b:" + bc if re.fullmatch(r"\d{8,14}", bc) else "n:" + norm(rec["name"]))
        old = db["items"].get(key) or {}
        rec["text"] = old.get("text") or {}
        rec["verified"] = True
        rec["updated"] = today()
        if re.fullmatch(r"\d{8,14}", bc):
            rec["barcode"] = bc
        put_record(db, key, rec, [rec["name"], (rec["brand"] + " " + rec["name"]).strip()])
        if re.fullmatch(r"\d{8,14}", bc) and key != "b:" + bc:
            db["items"]["b:" + bc] = rec
        save_products(db)
    return j({"ok": True, "key": key})


@app.get("/api/list")
def saved_list():
    return j(load_state().get("boycott") or {"none": True})


@app.route("/api/<path:_>", methods=["GET", "POST"])
def api_404(_):
    return j({"error": "Not found"}, 404)


# ---------- front end ----------
@app.get("/data.js")
def data_js():
    js = DATA_JS
    L = load_state().get("boycott")
    if L:
        js += ("\n/* owner's updated list */\nObject.assign(window.SC_SOURCES," + json.dumps(L.get("sources", {}))
               + ");window.SC_BOYCOTT=" + json.dumps(L["entries"]) + ";window.SC_LIST_DATE=" + json.dumps(L["updated"]) + ";\n")
    return Response(js, mimetype="text/javascript", headers={"Cache-Control": "no-cache"})


@app.get("/")
def index():
    r = send_from_directory(STATIC, "index.html")
    r.headers["Cache-Control"] = "no-cache"
    return r


@app.get("/<path:p>")
def static_files(p):
    r = send_from_directory(STATIC, p)
    if p.endswith(".webmanifest"):
        r.mimetype = "application/manifest+json"
    elif p.endswith(".woff2"):
        r.mimetype = "font/woff2"
        r.headers["Cache-Control"] = "public, max-age=31536000, immutable"
    elif p.endswith(".svg"):
        r.mimetype = "image/svg+xml"
    return r


@app.after_request
def headers(r):
    r.headers.setdefault("X-Content-Type-Options", "nosniff")
    r.headers.setdefault("Referrer-Policy", "no-referrer")
    return r


if __name__ == "__main__":
    port = int(os.environ.get("PORT", "8000"))
    print(f"Snack Check running: open http://localhost:{port}")
    app.run(host="0.0.0.0", port=port)
