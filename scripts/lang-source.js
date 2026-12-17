// Rebuilds static/lang-source.json: the English text the server translates into other languages.
// Run after changing English text in i18n.js or data.js:  node scripts/lang-source.js
const fs = require('fs'), path = require('path');
global.window = {};
const S = path.join(__dirname, '..', 'static');
for (const f of ['data.js', 'i18n.js', 'langs.js']) require(path.join(S, f));
const src = window.SC_LANGPACK.source();
fs.writeFileSync(path.join(S, 'lang-source.json'), JSON.stringify(src, null, 0));
console.log(Object.keys(src).length + ' strings');
