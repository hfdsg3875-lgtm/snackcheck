# Boycott list refresh (every 2 months)

1. Open the app → **Me** → **Copy current list**.
2. Open DeepSeek chat, turn **Search ON**, paste the prompt below, then paste the list under it.
3. Copy DeepSeek's answer → app → **Me** → paste in the box → enter your PIN → **Update list**.
   (The app checks the format. If it says "List not saved", copy the error back to DeepSeek and ask it to fix it.)

---

## Prompt to paste into DeepSeek

You are updating the boycott list for Snack Check, a snack-scanning app used by teens and families in Malaysia and Oman. Users see every entry with its sources, so accuracy matters more than size. Be neutral and factual. Never guess.

Search the web and update the JSON list I paste below.

What to do:
1. Check every existing entry is still accurate. Check that the organisation still lists it, that the parent company is still the owner, and that the brands under "terms" are still owned by that company. Fix or remove anything that's out of date. If a list has dropped a company, remove it or lower its level, and explain why in "note".
2. Add new entries only for companies that sell food, drinks or snacks, or that run supermarkets, cafés or fast food sold in Malaysia or Oman, and that have been added to a credible list. Credible lists include the BDS movement's official boycott guide, the UN Human Rights Office database of businesses linked to settlements, Ethical Consumer's Palestine list and BDS Malaysia, plus major news outlets reporting on large campaigns.
3. If an organisation has publicly said a brand is NOT on its list (for example, BDS has said this about KFC), keep the entry at level 2 and state that clearly in "note".

Levels:
- 3 = on an official list (BDS, UN database, Ethical Consumer)
- 2 = linked through its parent company, or a large grassroots campaign reported by major news
- 1 = only on viral social-media lists (unverified)

Strict rules:
- Every entry needs at least one source. Every source must be a real https link you actually found. Don't make up links.
- "sources" (top level) maps a short key (letters, numbers or _ only) to {"name","url","date"}. Keep existing keys and add new ones as needed. Each entry's "sources" is a list of ["key", "short detail under 240 characters"].
- "terms" = brand and company names as printed on packs (max 60 per entry, each under 60 characters). Don't add generic words.
- "why" is under 240 characters. "note" is optional and under 240 characters. "name" is under 80 characters.
- Set "updated" to today's date as YYYY-MM-DD.
- Keep exactly this structure:
{"updated":"YYYY-MM-DD","sources":{"key":{"name":"","url":"https://…","date":""}},"entries":[{"name":"","level":3,"terms":[""],"why":"","sources":[["key","detail"]],"note":""}]}

Reply with ONLY the JSON, no explanation. After the JSON, add one line starting with "CHANGES:" that lists what you added, removed or changed.

Here is the current list:
[PASTE THE LIST HERE]
