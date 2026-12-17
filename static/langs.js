/* Every language Snack Check offers. English, Arabic and Malay are written by hand (i18n.js).
   Any other language is translated once by the AI on the server, cached for everyone, and marked as auto-translated.
   [code, English name, native name, right-to-left] */
window.SC_LANGS = [
  ['en', 'English', 'English'], ['ar', 'Arabic', 'العربية', 1], ['ms', 'Malay', 'Bahasa Melayu'],
  ['af', 'Afrikaans', 'Afrikaans'], ['sq', 'Albanian', 'Shqip'], ['am', 'Amharic', 'አማርኛ'], ['hy', 'Armenian', 'Հայերեն'],
  ['as', 'Assamese', 'অসমীয়া'], ['az', 'Azerbaijani', 'Azərbaycanca'], ['eu', 'Basque', 'Euskara'], ['be', 'Belarusian', 'Беларуская'],
  ['bn', 'Bengali', 'বাংলা'], ['bs', 'Bosnian', 'Bosanski'], ['bg', 'Bulgarian', 'Български'], ['my', 'Burmese', 'မြန်မာ'],
  ['ca', 'Catalan', 'Català'], ['ceb', 'Cebuano', 'Cebuano'], ['zh-CN', 'Chinese (Simplified)', '简体中文'], ['zh-TW', 'Chinese (Traditional)', '繁體中文'],
  ['hr', 'Croatian', 'Hrvatski'], ['cs', 'Czech', 'Čeština'], ['da', 'Danish', 'Dansk'], ['dv', 'Dhivehi', 'ދިވެހި', 1],
  ['nl', 'Dutch', 'Nederlands'], ['et', 'Estonian', 'Eesti'], ['fil', 'Filipino (Tagalog)', 'Filipino'], ['fi', 'Finnish', 'Suomi'],
  ['fr', 'French', 'Français'], ['gl', 'Galician', 'Galego'], ['ka', 'Georgian', 'ქართული'], ['de', 'German', 'Deutsch'],
  ['el', 'Greek', 'Ελληνικά'], ['gu', 'Gujarati', 'ગુજરાતી'], ['ht', 'Haitian Creole', 'Kreyòl ayisyen'], ['ha', 'Hausa', 'Hausa'],
  ['he', 'Hebrew', 'עברית', 1], ['hi', 'Hindi', 'हिन्दी'], ['hu', 'Hungarian', 'Magyar'], ['is', 'Icelandic', 'Íslenska'],
  ['ig', 'Igbo', 'Igbo'], ['id', 'Indonesian', 'Bahasa Indonesia'], ['ga', 'Irish', 'Gaeilge'], ['it', 'Italian', 'Italiano'],
  ['ja', 'Japanese', '日本語'], ['jv', 'Javanese', 'Basa Jawa'], ['kn', 'Kannada', 'ಕನ್ನಡ'], ['kk', 'Kazakh', 'Қазақ тілі'],
  ['km', 'Khmer', 'ខ្មែរ'], ['rw', 'Kinyarwanda', 'Ikinyarwanda'], ['ko', 'Korean', '한국어'], ['ku', 'Kurdish (Kurmanji)', 'Kurdî'],
  ['ckb', 'Kurdish (Sorani)', 'کوردی', 1], ['ky', 'Kyrgyz', 'Кыргызча'], ['lo', 'Lao', 'ລາວ'], ['lv', 'Latvian', 'Latviešu'],
  ['lt', 'Lithuanian', 'Lietuvių'], ['lb', 'Luxembourgish', 'Lëtzebuergesch'], ['mk', 'Macedonian', 'Македонски'], ['mg', 'Malagasy', 'Malagasy'],
  ['ml', 'Malayalam', 'മലയാളം'], ['mt', 'Maltese', 'Malti'], ['mr', 'Marathi', 'मराठी'], ['mn', 'Mongolian', 'Монгол'],
  ['ne', 'Nepali', 'नेपाली'], ['no', 'Norwegian', 'Norsk'], ['or', 'Odia', 'ଓଡ଼ିଆ'], ['ps', 'Pashto', 'پښتو', 1],
  ['fa', 'Persian (Farsi)', 'فارسی', 1], ['pl', 'Polish', 'Polski'], ['pt-BR', 'Portuguese (Brazil)', 'Português (Brasil)'], ['pt-PT', 'Portuguese (Portugal)', 'Português (Portugal)'],
  ['pa', 'Punjabi', 'ਪੰਜਾਬੀ'], ['ro', 'Romanian', 'Română'], ['ru', 'Russian', 'Русский'], ['sr', 'Serbian', 'Српски'],
  ['sd', 'Sindhi', 'سنڌي', 1], ['si', 'Sinhala', 'සිංහල'], ['sk', 'Slovak', 'Slovenčina'], ['sl', 'Slovenian', 'Slovenščina'],
  ['so', 'Somali', 'Soomaali'], ['es', 'Spanish', 'Español'], ['su', 'Sundanese', 'Basa Sunda'], ['sw', 'Swahili', 'Kiswahili'],
  ['sv', 'Swedish', 'Svenska'], ['tg', 'Tajik', 'Тоҷикӣ'], ['ta', 'Tamil', 'தமிழ்'], ['tt', 'Tatar', 'Татарча'],
  ['te', 'Telugu', 'తెలుగు'], ['th', 'Thai', 'ไทย'], ['ti', 'Tigrinya', 'ትግርኛ'], ['tr', 'Turkish', 'Türkçe'],
  ['tk', 'Turkmen', 'Türkmençe'], ['uk', 'Ukrainian', 'Українська'], ['ur', 'Urdu', 'اردو', 1], ['ug', 'Uyghur', 'ئۇيغۇرچە', 1],
  ['uz', 'Uzbek', 'Oʻzbekcha'], ['vi', 'Vietnamese', 'Tiếng Việt'], ['cy', 'Welsh', 'Cymraeg'], ['xh', 'Xhosa', 'isiXhosa'],
  ['yo', 'Yoruba', 'Yorùbá'], ['zu', 'Zulu', 'isiZulu']
];

/* The English text a translation is made from: every UI string plus the per-language texts in data.js.
   The server reads the same thing from lang-source.json (rebuilt with: node scripts/lang-source.js). */
window.SC_LANGPACK = {
  dataRoots: ['SC_LOCAL', 'SC_DANGER', 'SC_MEDS', 'SC_CONDITIONS', 'SC_ADDITIVES'],
  dataObjs() {
    const res = [];
    const walk = (p, o) => {
      if (Array.isArray(o)) o.forEach((x, i) => walk(p + '.' + i, x));
      else if (o && typeof o === 'object') {
        if (typeof o.en === 'string' && typeof o.ar === 'string') res.push([p, o]);
        for (const k of Object.keys(o)) walk(p + '.' + k, o[k]);
      }
    };
    for (const k of this.dataRoots) walk(k, window[k]);
    return res;
  },
  source() {
    const out = {}, D = window.SC_I18N.en;
    const fl = (p, v) => {
      if (typeof v === 'string') out[p] = v;
      else if (Array.isArray(v)) v.forEach((x, i) => fl(p + '.' + i, x));
      else if (v && typeof v === 'object') for (const k of Object.keys(v)) fl(p + '.' + k, v[k]);
    };
    for (const k of Object.keys(D)) fl('i:' + k, D[k]);
    for (const [p, o] of this.dataObjs()) out['d:' + p] = o.en;
    return out;
  },
  /* put a translation in place: SC_I18N[code] mirrors SC_I18N.en, data objects get a [code] text */
  apply(code, map) {
    const D = window.SC_I18N.en;
    const tr = (p, v) => {
      if (typeof v === 'string') return typeof map[p] === 'string' ? map[p] : v;
      if (Array.isArray(v)) return v.map((x, i) => tr(p + '.' + i, x));
      if (v && typeof v === 'object') { const o = {}; for (const k of Object.keys(v)) o[k] = tr(p + '.' + k, v[k]); return o; }
      return v;
    };
    const L = {};
    for (const k of Object.keys(D)) L[k] = tr('i:' + k, D[k]);
    window.SC_I18N[code] = L;
    for (const [p, o] of this.dataObjs()) if (typeof map['d:' + p] === 'string') o[code] = map['d:' + p];
  }
};
if (typeof module !== 'undefined') module.exports = {};
