# Snack Check
AI snack checker for teens. Scan a barcode or snap a pack to get a simple health score, halal and boycott checks, and a healthier swap you can buy in Oman. Built with Flask and DeepSeek as an installable PWA in English, Arabic and Malay.


```
app.py              Python server (Flask): serves the app + the API, holds your DeepSeek key
requirements.txt    Python packages
.env.example        copy to .env and fill in your key + PIN
static/             the app phones see: index.html (HTML + JavaScript), data.js (boycott + halal data),
                    sw.js, manifest.webmanifest, icons/, lib/ (barcode scanner + QR code libraries)
storage/state.json  created automatically: on/off switch, daily counter, stats, reports, your updated boycott list
storage/products.json  created automatically: the Snack Check product database (every checked product, your fixes)
```

## Run it in PyCharm (Linux)
1. Unzip this folder, then in PyCharm: **File → Open** → pick the `Snack Check Python` folder → **Trust project**.
2. If PyCharm offers to **create a virtual environment from requirements.txt**, click **OK**. If not: **Settings → Project → Python Interpreter → Add Interpreter → Local → Virtualenv → OK**, then open `requirements.txt` and click **Install requirements**.
3. Right-click `.env.example` → **Copy**, paste it as `.env`. Put in your `DEEPSEEK_API_KEY` and a 6+ digit `ADMIN_PIN`.
4. Open `app.py` → click the green **Run** arrow at the top. The Run panel shows `Snack Check running: open http://localhost:8000`.
5. Open http://localhost:8000 in your browser. Stop it with the red square.

On the laptop, everything works at localhost, including the barcode camera. On a phone, the camera needs the https link from Vercel (see below).

## Run it on your laptop without PyCharm
1. Install Python 3.10+.
2. In this folder:
   ```
   pip install -r requirements.txt
   cp .env.example .env        (on Windows: copy .env.example .env)
   ```
3. Open `.env` and put in your DeepSeek key (from platform.deepseek.com → API Keys) and a 6+ digit PIN.
4. `python app.py`, then open http://localhost:8000

The camera barcode scanner needs **https** to work on a phone, so for real phone testing, put it online (below).

## Put it on your phone as an app (today, from your laptop)
1. Run Snack Check with a phone link: in PyCharm's **Terminal** tab (bottom), type
   `bash start-phone-link.sh`
   (first time only it downloads Cloudflare's free `cloudflared` tool).
2. Wait for a line with `https://something.trycloudflare.com`. Open that link on your laptop → **Me** tab → it shows a **QR code**. Scan it with your phone.
3. Install it with its logo:
   - **iPhone:** open in **Safari** → **Share** → **Add to Home Screen** → Add.
   - **Android:** open in **Chrome** → **⋮** → **Install app** (or Add to Home screen).
4. Allow the camera when the barcode scanner asks.

This link only works while your laptop is on and the script is running, and it **changes every time you restart**. For a permanent link and icon (for testers), use Vercel below.

## Put it online with Vercel (permanent link for testers)
Vercel finds `app.py` and runs it automatically. No build settings needed.
1. **vercel.com → Add New → Project → Import** this GitHub repo → **Deploy**.
2. **Settings → Environment Variables**, add:
   - `DEEPSEEK_API_KEY` = your DeepSeek key
   - `ADMIN_PIN` = your own 6+ digit PIN (not the example one)
   - `DAILY_CAP` = 150
3. **Storage → Create Database → Redis** (or Upstash), free plan, and **connect it to this project**. It adds `REDIS_URL` (or the `KV_REST_API_*` keys) by itself. This keeps your pause switch, stats, saved products and boycott list. Without it the app still works, but those reset every few minutes.
4. **Deployments → ⋯ → Redeploy** so the new settings load.
5. Open `https://<your-project>.vercel.app/api/status`. Check `"ai": true` and `"storage": "redis"`.

Every push to `main` goes live on its own. Open the link → **Me** shows the QR code for testers.

**Never commit `.env`.** Keys and PINs live only in Vercel's settings.

## Other hosts (Render, Railway)
- Start command: `gunicorn app:app --workers 1 --threads 8 --bind 0.0.0.0:$PORT`
- Same environment variables. Add a persistent disk at `storage/`, or the Upstash variables above.

## Owner controls (inside the app → Me)
- **Me → Owner login** (small link at the bottom) → type your PIN. The server checks it and logs this phone in as the owner for 12 hours. Nobody else ever sees the owner controls.
- **Pause for everyone / Turn on.** While paused, testers see "Paused for now". Tapping "I'm the owner" only opens a PIN box: nothing unlocks without the right PIN, and every public API is closed on the server too. You can still use the app while it's paused.
- **Boycott list → Copy current list → refresh it with DeepSeek (BOYCOTT-REFRESH-PROMPT.md) → paste → Update list.** After 60 days, an orange reminder tells you to refresh it.
- 8 wrong PINs from one phone in an hour locks that phone out for the hour (40 in total locks everyone out for the hour).
- Optional extra setting: `OWNER_SECRET` (any long random text) makes owner logins even harder to forge. Changing your PIN logs out every owner phone.

## Rules (for anyone changing the code)
- The AI never sets the health score. `score()` in static/index.html does, using fixed rules.
- If fewer than 3 of sugar/fat/sat fat/salt are known, show "Not enough info". Never 100% by default.
- Halal is never certified by the app. Every boycott entry needs real https sources.
- The DeepSeek key stays in `.env` on the server. Never put it in static/.
- Not food (Dettol, bleach, soap, insect spray, batteries, medicine…) always shows the red danger card with 0%, the emergency number (Oman 9999, Malaysia 999) and what to do. The word list is `SC_DANGER` in static/data.js; the AI also flags non-food.
- Effects use the product's own numbers and are worded differently for different products (variants in static/i18n.js).

## Features
- Health & diet (Me tab): searchable list of 30 allergies, conditions, diets and goals. Saved only on the phone, never sent to the server or the AI. Each result gets a "For you" box (e.g. "Contains peanuts: not suitable for peanut allergy")
- Fresh and traditional foods: dates, fruit, nuts are scored fairly (natural sugar isn't treated as added sugar); halwa, luqaimat, qahwa, karak are recognised
- Medicines: a "not a snack" card that says what common medicines are (paracetamol, ibuprofen, aspirin, antibiotics, antihistamines)
- Danger alerts for anything that isn't food, including non-food barcodes (looked up in Open Beauty Facts and Open Products Facts)
- Knows far more products: Snack Check database → Open Food Facts (millions of products, Oman/Malaysia first) → AI (knows Gulf brands) → reading the label
- Boycott: brand-to-company links (e.g. Arwa → Coca-Cola, Sting/7Up/Aquafina → PepsiCo, Rani/Barbican → Aujan, half owned by Coca-Cola), "Gulf brand" for local brands, "Not listed" with the lists we checked, and "Brand unclear" only when the brand truly can't be read
- Owner stats and "Wrong result?" reports (Me → Owner PIN → Show stats)
- Product database: every checked product is saved; repeat scans are instant and free. Fix any product from a report or "Edit a product"; your version shows as "Checked by Snack Check ✓"
- Halal certificates: add "certified by" + certificate link in the product editor; the app then shows "Certified"
- English, Arabic (right-to-left) and Malay: Me → Language. Owner controls stay in English
- Where to buy (Oman): swap suggestions get Talabat and Lulu buttons (copies the swap name, opens the shop)
- My week: weekly goal, 6 badges, "Share my week" summary for parents

## Languages
English, Arabic and Malay are written by hand in `static/i18n.js`. The other 98 languages in `static/langs.js` are translated by the AI the first time someone picks one, then cached in Redis for everyone (and on each phone).
After changing any English text in `i18n.js` or `data.js`, run `node scripts/lang-source.js` and commit `static/lang-source.json`, so translations refresh. `LANG_GEN_PER_DAY` (default 120) caps how many translation parts the AI may make per day.
