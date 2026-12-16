/* Boycott + halal reference data for Snack Check.
   Every boycott entry names its sources. Update the dates when you refresh a list. */
window.SC_LIST_DATE = "2026-12-16";
window.SC_SOURCES = {
  bds: { name: "BDS movement: official boycott guide", url: "https://bdsmovement.net/Guide-to-BDS-Boycott", date: "Guide published Dec 2024, checked Dec 2026" },
  ec: { name: "Ethical Consumer: Palestine boycott list", url: "https://www.ethicalconsumer.org/ethical-campaigns-boycotts/palestine-boycott-list", date: "Published Dec 2024, updated Jan 2025" },
  un26: { name: "UN Human Rights Office settlements database (Sept 2026 update), as reported by Israel Hayom", url: "https://www.israelhayom.com/2026/09/26/catastrophic-this-is-only-the-beginning-israeli-businesses-react-to-un-blacklist/", date: "25 Sep 2026" },
  un25: { name: "UN Human Rights Office settlements database (2025 update)", url: "https://www.un.org/unispal/?p=311828", date: "26 Sep 2025, still listed in 2026 update" },
  mynow: { name: "MalaysiaNow report on boycotted brands", url: "https://www.malaysianow.com/news/2025/09/08/brands-targeted-by-anti-israel-boycott-getting-new-lease-of-life-from-rm100-sara-aid", date: "8 Sep 2025" },
  star: { name: "The Star (Malaysia): Boycott hits the bottom line", url: "https://www.thestar.com.my/business/business-news/2024/12/16/boycott-hits-the-bottom-line", date: "16 Dec 2024" },
  newarab: { name: "The New Arab: Starbucks Malaysia store closures", url: "https://www.newarab.com/news/gaza-boycott-forces-starbucks-malaysia-close-stores", date: "20 Nov 2024" },
  aujan: { name: "The Coca-Cola Company: completes deal with Aujan Industries (Rani, Barbican)", url: "https://www.coca-colacompany.com/media-center/coca-cola-completes-transaction-with-aujan-industries", date: "Deal announced Dec 2011, checked Dec 2026" },
  islamicinfo: { name: "The Islamic Information: list of brands Muslims are boycotting", url: "https://theislamicinformation.com/?p=53040", date: "Grassroots list, checked Dec 2026" },
  istiklal: { name: "İstiklal (Turkey): boycotted chocolate brands", url: "https://www.istiklal.com.tr/foto-galeri/boykot-cikolata-markalari-942819h", date: "Grassroots list, checked Dec 2026" },
  ferreroil: { name: "Ferrero's own Israel website", url: "https://www.ferrero.com/il/en/disclaimer", date: "Checked Dec 2026" },
  marsjvp: { name: "Times of Israel: Mars teams up with JVP to scout Israeli foodtech", url: "https://www.timesofisrael.com/us-maker-of-twix-mms-to-scout-for-foodtech-in-israel-with-jvp/", date: "May 2019" },
  mdlztorr: { name: "Mondelēz press release: seed investment in Israeli startup Torr", url: "https://ir.mondelezinternational.com/news-releases/news-release-details/mondelez-international-snackfutures-makes-seed-investment", date: "10 Nov 2020" },
  straussdanone: { name: "Strauss Group: partnership with Danone", url: "https://www.strauss-group.com/partner/partnership_danone/", date: "Checked Dec 2026" },
  cjpmesabra: { name: "CJPME: Sabra boycott campaign factsheet", url: "https://www.cjpme.org/fs_239", date: "April 2024" },
  afscgm: { name: "AFSC: General Mills divested, boycott of Pillsbury ended", url: "https://afsc.org/action/tell-general-mills-thank-you-divesting-occupation", date: "2022" },
  irishtimes: { name: "The Irish Times: the Israel-linked goods you might find in your house", url: "https://www.irishtimes.com/ireland/2025/09/14/from-pampers-to-pot-noodle-the-israel-linked-goods-you-might-find-in-your-house", date: "14 Sep 2025" },
  scmp: { name: "South China Morning Post: viral Indonesian boycott list", url: "https://www.scmp.com/week-asia/people/article/3240503/anti-israel-boycotts-indonesia-hit-mcdonalds-pringles-malaysians-quit-singapores-grab-over-gaza-war", date: "Nov 2023" }
};

/* level 3 = on an official list (BDS, Ethical Consumer, UN database)
   level 2 = linked through a parent company, or a large grassroots campaign
   level 1 = only on viral social-media lists (unverified) */
window.SC_BOYCOTT = [
  { name: "Coca-Cola", level: 3, terms: ["Coca-Cola", "Coca Cola", "Coke", "Sprite", "Fanta", "Powerade", "Minute Maid", "Dasani", "Smartwater", "Glaceau", "Costa Coffee", "Innocent", "Honest Tea", "Schweppes", "Arwa", "Kinley", "Bonaqua", "Fuze Tea", "Fuzetea", "Canada Dry", "Thums Up"],
    why: "Accused of involvement in illegal Israeli settlements.",
    sources: [["bds", "Organic boycott target: BDS supports the grassroots boycott."], ["ec", "Level 1 brand. Lists Fanta, Sprite, Powerade, Costa Coffee, Innocent and others as Coca-Cola brands."]],
    note: "Arwa is Coca-Cola's water brand in the Gulf. Schweppes and Canada Dry belong to Coca-Cola in the Gulf but not in every country." },
  { name: "SodaStream", level: 3, terms: ["SodaStream"], why: "Accused of exploiting Bedouin workers at its Negev factory.",
    sources: [["bds", "Consumer boycott priority target."], ["ec", "Level 1 brand."]] },
  { name: "PepsiCo", level: 2, terms: ["PepsiCo", "Pepsi", "Lay's", "Lays", "Doritos", "Cheetos", "Ruffles", "Mountain Dew", "Mirinda", "Quaker", "Sabra", "Walkers", "Twisties", "7Up", "7 Up", "Seven Up", "Aquafina", "Gatorade", "Sting", "Rockstar", "Kurkure", "Fritos", "Tostitos", "Smith's"],
    why: "PepsiCo owns SodaStream, a BDS priority target.",
    sources: [["bds", "Lists SodaStream as a priority target. BDS targets SodaStream itself, not every PepsiCo brand."]],
    note: "Many shoppers boycott all PepsiCo brands because of the link. That's your choice, so this shows as linked, not listed. Outside the US, 7Up is a PepsiCo brand." },
  { name: "Rani & Barbican (Aujan)", level: 2, terms: ["Rani", "Barbican", "Aujan"],
    why: "The Coca-Cola Company owns about half of Aujan's drinks business, which makes Rani and Barbican.",
    sources: [["aujan", "Coca-Cola bought about half of Aujan's beverage business, including the Rani and Barbican brands."]],
    note: "The Vimto licence stayed with Aujan's own company, so Vimto isn't included here." },
  { name: "Carrefour", level: 3, terms: ["Carrefour"], why: "Accused of involvement in illegal Israeli settlements.",
    sources: [["bds", "Consumer boycott priority target."], ["ec", "Level 1 brand."]] },
  { name: "McDonald's", level: 3, terms: ["McDonald's", "McDonalds"], why: "Israeli franchise gave free meals to the Israeli military in 2023.",
    sources: [["bds", "Organic boycott target."]] },
  { name: "Burger King", level: 3, terms: ["Burger King"], why: "Accused of donating meals to the Israeli military.", sources: [["bds", "Organic boycott target."], ["ec", "Level 1 brand."]] },
  { name: "Domino's Pizza", level: 3, terms: ["Domino's", "Dominos"], why: "Accused of donating meals to the Israeli military.", sources: [["bds", "Organic boycott target."], ["ec", "Level 1 brand."]] },
  { name: "Pizza Hut", level: 3, terms: ["Pizza Hut"], why: "Accused of donating meals to the Israeli military.", sources: [["bds", "Organic boycott target."], ["ec", "Level 1 brand."]] },
  { name: "Papa John's", level: 3, terms: ["Papa John's", "Papa Johns"], why: "Accused of donating meals to the Israeli military.", sources: [["bds", "Organic boycott target."], ["ec", "Level 1 brand."]] },
  { name: "Energy Team", level: 3, terms: ["Energy Team"], why: "Accused of sponsoring an Israeli military-technology conference.", sources: [["ec", "Level 1 brand."]] },
  { name: "Tnuva", level: 3, terms: ["Tnuva"], why: "Added to the UN database of businesses involved in settlement activity.", sources: [["un26", "Added in the Sept 2026 update."]] },
  { name: "Aroma Espresso Bar", level: 3, terms: ["Aroma Espresso", "Aroma Espresso Bar"], why: "Added to the UN database of businesses involved in settlement activity.", sources: [["un26", "Added in the Sept 2026 update."]] },
  { name: "Nestlé", level: 2, terms: ["Nestle", "Nestlé", "KitKat", "Kit Kat", "Milo", "Nescafe", "Nescafé", "Maggi", "Nesquik", "Smarties", "Cerelac", "Nestum", "Koko Krunch", "Polo", "Nestle Pure Life", "Pure Life", "Lion bar", "Perrier", "San Pellegrino", "S.Pellegrino", "Acqua Panna", "Aero", "Quality Street", "Coffee-mate", "Coffee Mate", "Nido", "Milkybar"],
    why: "Owns Israeli food company Osem. On the Arab League's boycott list since 2006.",
    sources: [["mynow", "Widely boycotted in Malaysia, though not on the official BDS list."]] },
  { name: "Starbucks", level: 2, terms: ["Starbucks"], why: "Large grassroots boycott in Malaysia and the Gulf.",
    sources: [["newarab", "BDS Malaysia had not confirmed a position on Starbucks."]] },
  { name: "KFC", level: 2, terms: ["KFC"], why: "Large grassroots boycott in Malaysia.",
    sources: [["star", "BDS has clarified that KFC has never been on its boycott list."]] },
  { name: "Strauss Group (Sabra, Max Brenner)", level: 2, terms: ["Strauss", "Strauss Group", "Sabra", "Max Brenner"],
    why: "Israeli food company. BDS campaigns have targeted its Sabra hummus since 2010 over its support for Israeli army brigades.",
    sources: [["cjpmesabra", "Sabra is a BDS boycott target because of Strauss Group's support for the Israeli army."]],
    note: "Sabra is a joint venture of Strauss and PepsiCo." },
  { name: "Danone", level: 2, terms: ["Danone", "Activia", "Actimel", "Evian", "Volvic", "Alpro", "Danette", "Danonino", "Oikos", "Aptamil"],
    why: "Danone has owned 20% of Strauss Health, part of Israel's Strauss Group, since 1996.",
    sources: [["straussdanone", "Strauss confirms Danone bought 20% of Strauss Health in 1996 and licenses its dairy know-how."]],
    note: "Named on Turkish and Indonesian grassroots lists too. Danone says it has no factories in Israel." },
  { name: "Ferrero (Kinder, Nutella, Ferrero Rocher, Tic Tac)", level: 1, terms: ["Ferrero", "Ferrero Rocher", "Kinder", "Kinder Bueno", "Kinder Joy", "Kinder Surprise", "Kinder Chocolate", "Kinder Delice", "Nutella", "Tic Tac", "TicTac", "Raffaello", "Hanuta", "Mon Cheri", "Mon Chéri", "Pocket Coffee", "Thorntons", "Fox's Biscuits", "Eat Natural", "Keebler", "Famous Amos", "Royal Dansk", "Ferrara"],
    why: "On widely shared grassroots boycott lists across Muslim countries and Turkey. Ferrero sells its brands in Israel and has an office there.",
    sources: [["islamicinfo", "Lists Ferrero Rocher and Kinder Bueno."], ["istiklal", "Lists Ferrero, Kinder and Nutella."], ["ferreroil", "Ferrero runs an Israel site selling Nutella, Kinder, Tic Tac and Ferrero Rocher."]],
    note: "Not on the official BDS priority list. Ferrero is Italian, not Israeli." },
  { name: "Mars (Snickers, Galaxy, M&M's, Twix)", level: 1, terms: ["Mars", "Mars Wrigley", "Snickers", "Galaxy", "Galaxy Jewels", "M&M's", "M&Ms", "Twix", "Bounty", "Maltesers", "Milky Way", "Skittles", "Starburst", "Wrigley", "Wrigley's", "Doublemint", "Hubba Bubba", "Orbit gum", "Extra gum", "Revels"],
    why: "On grassroots boycott lists in Turkey, Indonesia and Muslim communities. Since 2019 Mars has partnered with Israeli fund JVP to invest in Israeli foodtech.",
    sources: [["istiklal", "Lists Mars, Snickers, Galaxy, Twix and M&M's."], ["marsjvp", "Mars partnered with Jerusalem Venture Partners on Israeli foodtech R&D."]],
    note: "Not on the official BDS priority list." },
  { name: "Mondelēz (Oreo, Cadbury, Toblerone, Milka)", level: 1, terms: ["Mondelez", "Mondelēz", "Oreo", "Cadbury", "Dairy Milk", "Toblerone", "Milka", "Chips Ahoy", "Ritz", "Tang", "Halls", "Trident", "belVita", "Tuc", "Sour Patch Kids", "Clorets", "Dentyne", "Bubbaloo", "Cote d'Or", "Côte d'Or"],
    why: "On grassroots boycott lists in Turkey and Muslim communities. Mondelēz invested in Israeli startup Torr in 2020 and works with Israel's The Kitchen incubator.",
    sources: [["istiklal", "Lists Mondelez, Milka, Oreo and Toblerone."], ["mdlztorr", "Mondelēz's own press release on its Israeli startup investment."]],
    note: "Not on the official BDS priority list." },
  { name: "General Mills / Pillsbury (boycott ended)", level: 0, ended: true, terms: ["General Mills", "Pillsbury", "Nature Valley", "Betty Crocker", "Old El Paso", "Fibre One", "Haagen-Dazs", "Häagen-Dazs"],
    why: "Was boycotted for making Pillsbury products in an Israeli settlement. It sold its Israeli business in 2022, and the campaign ended its boycott.",
    sources: [["afscgm", "AFSC, which led the boycott, says it has ended the boycott of Pillsbury."]],
    note: "Outside the US, Häagen-Dazs and Cheerios can belong to other companies." },
  { name: "Unilever", level: 1, terms: ["Unilever", "Knorr", "Hellmann's", "Hellmanns", "Pot Noodle", "Magnum", "Cornetto", "Wall's"], why: "Named on viral social-media boycott lists.",
    sources: [["scmp", "Viral list of 121 brands. SCMP notes some of these lists are unreliable."], ["irishtimes", "Names Pot Noodle, Hellmann's, Knorr and Magnum as Unilever brands on the boycott list."]],
    note: "Magnum and Cornetto now belong to The Magnum Ice Cream Company, which split from Unilever in 2025." },
  { name: "Pringles", level: 1, terms: ["Pringles"], why: "Named on viral social-media boycott lists.", sources: [["scmp", "Viral list of 121 brands. SCMP notes some of these lists are unreliable."]] }
];

/* Gulf brands: shown as "Gulf brand" when they're on no list */
window.SC_LOCAL = [
  { terms: ["Oman Chips"], country: { en: "Oman", ar: "عُمان", ms: "Oman" } },
  { terms: ["Mazoon"], country: { en: "Oman", ar: "عُمان", ms: "Oman" } },
  { terms: ["Almarai", "Al Marai"], country: { en: "Saudi Arabia", ar: "السعودية", ms: "Arab Saudi" } },
  { terms: ["Nadec"], country: { en: "Saudi Arabia", ar: "السعودية", ms: "Arab Saudi" } },
  { terms: ["Al Rabie"], country: { en: "Saudi Arabia", ar: "السعودية", ms: "Arab Saudi" } },
  { terms: ["Sunbulah"], country: { en: "Saudi Arabia", ar: "السعودية", ms: "Arab Saudi" } },
  { terms: ["Al Rawabi"], country: { en: "the UAE", ar: "الإمارات", ms: "UAE" } },
  { terms: ["Masafi"], country: { en: "the UAE", ar: "الإمارات", ms: "UAE" } },
  { terms: ["Mai Dubai"], country: { en: "the UAE", ar: "الإمارات", ms: "UAE" } },
  { terms: ["Al Ain Water", "Al Ain"], country: { en: "the UAE", ar: "الإمارات", ms: "UAE" } },
  { terms: ["Lacnor"], country: { en: "the UAE", ar: "الإمارات", ms: "UAE" } },
  { terms: ["Tiffany"], country: { en: "the UAE", ar: "الإمارات", ms: "UAE" } },
  { terms: ["Pofak"], country: { en: "Oman", ar: "عُمان", ms: "Oman" } },
  { terms: ["Halwa Bawshar", "Bawshar"], country: { en: "Oman", ar: "عُمان", ms: "Oman" } },
  { terms: ["Nabil"], country: { en: "Jordan", ar: "الأردن", ms: "Jordan" } }
];

/* Not food: these words mean "never eat or drink this". Checked before anything else. */
window.SC_DANGER = [
  ["cleaner", ["dettol", "savlon", "clorox", "bleach", "harpic", "domestos", "lysol", "mr muscle", "disinfectant", "antiseptic", "floor cleaner", "toilet cleaner", "glass cleaner", "drain cleaner", "oven cleaner", "kitchen cleaner", "bathroom cleaner", "dishwashing", "dish soap", "washing up liquid", "fairy liquid", "pril", "dishwasher tablet", "dishwasher tablets", "caustic soda", "sodium hypochlorite", "ammonia", "stain remover", "vanish"]],
  ["detergent", ["detergent", "laundry", "washing powder", "washing liquid", "ariel", "persil", "tide pods", "bonux", "downy", "fabric softener", "softlan"]],
  ["insecticide", ["insecticide", "insect spray", "insect killer", "bug spray", "mosquito spray", "mosquito repellent", "baygon", "mortein", "pif paf", "rat poison", "pesticide", "ant killer", "cockroach killer"]],
  ["fuel", ["petrol", "gasoline", "kerosene", "diesel fuel", "lighter fluid", "antifreeze", "engine oil", "motor oil", "brake fluid", "paint thinner", "turpentine", "white spirit", "methanol", "acetone", "nail polish remover", "super glue", "glue", "wall paint"]],
  ["battery", ["battery", "batteries", "button cell", "coin cell"]],
  ["silica", ["silica gel", "do not eat"]],
  ["tobacco", ["cigarette", "cigarettes", "e-cigarette", "vape", "vape juice", "e-liquid", "nicotine", "tobacco", "shisha", "mu'assel", "snus"]],
  ["personal_care", ["soap", "hand wash", "handwash", "body wash", "shower gel", "shampoo", "conditioner", "toothpaste", "mouthwash", "listerine", "deodorant", "perfume", "cologne", "body spray", "body lotion", "lotion", "sunscreen", "sunblock", "hair gel", "hair dye", "nail polish", "hand sanitizer", "hand sanitiser", "sanitizer", "sanitiser", "lifebuoy", "palmolive", "dove soap", "lux soap", "makeup", "lipstick"]],
  ["medicine", ["paracetamol", "panadol", "adol", "fevadol", "tylenol", "calpol", "ibuprofen", "brufen", "nurofen", "advil", "profinal", "aspirin", "disprin", "antibiotic", "antibiotics", "amoxicillin", "augmentin", "cetirizine", "zyrtec", "loratadine", "claritine", "antihistamine", "omeprazole", "metformin", "insulin", "cough syrup", "medicine", "pills", "painkiller", "painkillers"]]
];

/* Common medicines: what they are, in plain words (shown on the medicine card) */
window.SC_MEDS = [
  { terms: ["paracetamol", "panadol", "adol", "fevadol", "tylenol", "calpol"], en: "Paracetamol: for pain and fever. Too much can badly damage the liver.", ar: "باراسيتامول: للألم والحرارة. الجرعة الزائدة قد تضر الكبد بشدة.", ms: "Parasetamol: untuk sakit dan demam. Terlebih dos boleh merosakkan hati dengan teruk." },
  { terms: ["ibuprofen", "brufen", "nurofen", "advil", "profinal"], en: "Ibuprofen: for pain, fever and swelling. Best taken with food.", ar: "إيبوبروفين: للألم والحرارة والتورم. الأفضل تناوله مع الطعام.", ms: "Ibuprofen: untuk sakit, demam dan bengkak. Sebaiknya diambil bersama makanan." },
  { terms: ["aspirin", "disprin"], en: "Aspirin: a painkiller. Not for under-16s unless a doctor says so.", ar: "أسبرين: مسكّن للألم. لا يُعطى لمن هم دون 16 عاماً إلا بأمر الطبيب.", ms: "Aspirin: ubat tahan sakit. Bukan untuk bawah 16 tahun kecuali atas nasihat doktor." },
  { terms: ["antibiotic", "antibiotics", "amoxicillin", "augmentin"], en: "Antibiotic: only with a doctor's prescription. Finish the course exactly as prescribed.", ar: "مضاد حيوي: بوصفة طبية فقط. أكمل العلاج كما وصفه الطبيب.", ms: "Antibiotik: hanya dengan preskripsi doktor. Habiskan mengikut arahan." },
  { terms: ["cetirizine", "zyrtec", "loratadine", "claritine", "antihistamine"], en: "Antihistamine: for allergies like hay fever. Some types can make you sleepy.", ar: "مضاد هيستامين: للحساسية مثل حساسية الأنف. بعض أنواعه تسبب النعاس.", ms: "Antihistamin: untuk alahan seperti resdung. Sesetengahnya menyebabkan mengantuk." }
];

/* Fresh and whole foods: natural sugar isn't counted against them */
window.SC_WHOLE = ["dates", "tamr", "khalas", "khenaizi", "fard", "medjool", "ajwa", "sukkari", "banana", "bananas", "apple", "apples", "orange", "oranges", "mango", "mangoes", "watermelon", "melon", "grapes", "strawberries", "pomegranate", "pear", "peach", "kiwi", "pineapple", "papaya", "guava", "figs", "raisins", "apricots", "cucumber", "carrots", "carrot sticks", "tomato", "almonds", "cashews", "pistachios", "walnuts", "peanuts", "mixed nuts", "plain yogurt", "plain laban", "fresh milk"];

/* Health & diet options (saved only on the phone, never sent anywhere).
   t: allergen/diet words found in the ingredients; n: nutrients to watch */
window.SC_CONDITIONS = [
  { g: "allergy", id: "peanut", en: "Peanut allergy", ar: "حساسية الفول السوداني", ms: "Alahan kacang tanah", t: ["peanut", "peanuts", "groundnut", "groundnuts", "arachis"] },
  { g: "allergy", id: "treenut", en: "Tree nut allergy", ar: "حساسية المكسرات", ms: "Alahan kekacang pokok", t: ["almond", "almonds", "hazelnut", "hazelnuts", "cashew", "cashews", "pistachio", "pistachios", "walnut", "walnuts", "pecan", "pecans", "macadamia", "brazil nut", "praline", "nuts", "tree nuts"] },
  { g: "allergy", id: "milk", en: "Milk allergy", ar: "حساسية الحليب", ms: "Alahan susu", t: ["milk", "milk powder", "skimmed milk", "whole milk", "whey", "casein", "caseinate", "lactose", "butter", "cream", "cheese", "yogurt", "yoghurt", "ghee", "milk solids", "milk fat"] },
  { g: "allergy", id: "lactose", en: "Lactose intolerance", ar: "عدم تحمّل اللاكتوز", ms: "Tidak tahan laktosa", t: ["milk", "milk powder", "skimmed milk", "whole milk", "lactose", "whey", "cream", "milk solids", "yogurt", "yoghurt", "cheese"] },
  { g: "allergy", id: "egg", en: "Egg allergy", ar: "حساسية البيض", ms: "Alahan telur", t: ["egg", "eggs", "egg white", "egg yolk", "albumin", "albumen", "egg powder"] },
  { g: "allergy", id: "gluten", en: "Coeliac disease (gluten-free)", ar: "السيلياك (بدون غلوتين)", ms: "Penyakit seliak (bebas gluten)", t: ["wheat", "wheat flour", "barley", "rye", "gluten", "malt", "malt extract", "spelt", "semolina", "durum", "bulgur", "couscous", "oats"] },
  { g: "allergy", id: "wheat", en: "Wheat allergy", ar: "حساسية القمح", ms: "Alahan gandum", t: ["wheat", "wheat flour", "semolina", "durum", "spelt", "bulgur", "couscous"] },
  { g: "allergy", id: "soy", en: "Soy allergy", ar: "حساسية الصويا", ms: "Alahan soya", t: ["soy", "soya", "soybean", "soybeans", "soy lecithin", "soya lecithin", "tofu", "edamame"] },
  { g: "allergy", id: "sesame", en: "Sesame allergy", ar: "حساسية السمسم", ms: "Alahan bijan", t: ["sesame", "sesame seeds", "sesame oil", "tahini", "tahina"] },
  { g: "allergy", id: "fish", en: "Fish allergy", ar: "حساسية السمك", ms: "Alahan ikan", t: ["fish", "anchovy", "anchovies", "tuna", "salmon", "cod", "sardine", "sardines", "fish sauce", "fish oil"] },
  { g: "allergy", id: "shellfish", en: "Shellfish allergy", ar: "حساسية المحار والقشريات", ms: "Alahan kerang-kerangan", t: ["shrimp", "shrimps", "prawn", "prawns", "crab", "lobster", "shellfish", "crayfish", "mussels", "oysters", "clams", "squid"] },
  { g: "allergy", id: "mustard", en: "Mustard allergy", ar: "حساسية الخردل", ms: "Alahan mustard", t: ["mustard"] },
  { g: "health", id: "diabetes1", en: "Type 1 diabetes", ar: "السكري من النوع الأول", ms: "Diabetes jenis 1", n: ["sugar"] },
  { g: "health", id: "diabetes2", en: "Type 2 diabetes", ar: "السكري من النوع الثاني", ms: "Diabetes jenis 2", n: ["sugar"] },
  { g: "health", id: "prediabetes", en: "Prediabetes", ar: "ما قبل السكري", ms: "Pradiabetes", n: ["sugar"] },
  { g: "health", id: "bp", en: "High blood pressure", ar: "ارتفاع ضغط الدم", ms: "Darah tinggi", n: ["salt"] },
  { g: "health", id: "chol", en: "High cholesterol", ar: "ارتفاع الكوليسترول", ms: "Kolesterol tinggi", n: ["sat"] },
  { g: "health", id: "heart", en: "Heart disease", ar: "أمراض القلب", ms: "Penyakit jantung", n: ["salt", "sat"] },
  { g: "health", id: "kidney", en: "Kidney disease", ar: "أمراض الكلى", ms: "Penyakit buah pinggang", n: ["salt"], note: "kidney" },
  { g: "health", id: "pregnant", en: "Pregnant", ar: "حامل", ms: "Hamil", n: ["caffeine200"] },
  { g: "health", id: "asthma", en: "Asthma", ar: "الربو", ms: "Asma", t: ["sulphite", "sulfite", "sulphites", "sulfites", "sulphur dioxide", "sulfur dioxide", "metabisulphite", "metabisulfite", "e220", "e221", "e222", "e223", "e224", "e226", "e227", "e228"] },
  { g: "health", id: "pku", en: "PKU (phenylketonuria)", ar: "بيلة الفينيل كيتون (PKU)", ms: "PKU (fenilketonuria)", t: ["aspartame", "e951", "phenylalanine"] },
  { g: "health", id: "g6pd", en: "G6PD deficiency (favism)", ar: "نقص إنزيم G6PD (أنيميا الفول)", ms: "Kekurangan G6PD (favisme)", t: ["fava", "fava beans", "broad beans", "broad bean", "faba", "ful medames"] },
  { g: "health", id: "adhd", en: "ADHD", ar: "فرط الحركة وتشتت الانتباه", ms: "ADHD", n: ["colours"] },
  { g: "health", id: "cafsens", en: "Sensitive to caffeine", ar: "حساسية من الكافيين", ms: "Sensitif kepada kafein", n: ["caffeine"] },
  { g: "diet", id: "vegetarian", en: "Vegetarian", ar: "نباتي", ms: "Vegetarian", t: ["beef", "chicken", "pork", "lamb", "mutton", "meat", "gelatin", "gelatine", "bacon", "ham", "lard", "fish", "anchovy", "anchovies", "tuna", "shrimp", "prawn", "beef fat", "chicken fat", "animal fat"] },
  { g: "diet", id: "vegan", en: "Vegan", ar: "نباتي صرف", ms: "Vegan", t: ["beef", "chicken", "pork", "lamb", "mutton", "meat", "gelatin", "gelatine", "bacon", "ham", "lard", "fish", "anchovy", "tuna", "shrimp", "prawn", "animal fat", "milk", "milk powder", "whey", "casein", "lactose", "butter", "cream", "cheese", "yogurt", "yoghurt", "ghee", "egg", "eggs", "honey", "carmine", "e120", "shellac", "beeswax"] },
  { g: "goal", id: "gsugar", en: "Cutting down on sugar", ar: "أقلل السكر", ms: "Kurangkan gula", n: ["sugar"] },
  { g: "goal", id: "gsalt", en: "Watching my salt", ar: "أراقب الملح", ms: "Jaga garam", n: ["salt"] },
  { g: "goal", id: "gcaf", en: "Avoiding caffeine", ar: "أتجنب الكافيين", ms: "Elak kafein", n: ["caffeine"] },
  { g: "goal", id: "weight", en: "Losing weight", ar: "أخسر الوزن", ms: "Turunkan berat badan", n: ["kcal"] }
];

/* Popular snacks in Oman, the Gulf and worldwide: used for search suggestions and to help the AI recognise packs.
   Names only. Nutrition always comes from the pack, Open Food Facts or the AI, never from this list. */
window.SC_CATALOG = ["Oman Chips Chilli", "Oman Chips Salt", "Oman Chips Cheese", "Lay's Classic", "Lay's Salt & Vinegar", "Lay's Chili", "Lay's Ketchup", "Lay's Cheese", "Doritos Nacho Cheese", "Doritos Sweet Chili", "Cheetos Crunchy", "Cheetos Flamin' Hot", "Pringles Original", "Pringles Sour Cream & Onion", "Pringles Hot & Spicy", "Takis Fuego", "Ruffles", "Kurkure", "Bugles", "Bake Rolls", "7 Days Croissant", "Tiffany Break", "Tiffany Biscuits", "Oreo", "Chips Ahoy", "Tiffany Break Mini Fun", "Tiffany Break Delights", "Tiffany Chunkies", "Nabil Big Crunch", "Nabil Cremore", "Orion Choco Pie", "Pofak", "Shurooq chips", "Halwa Bawshar", "Cheese puffs", "Digestive biscuits", "Mcvitie's Digestive", "Loacker Wafers", "Kinder Bueno", "Kinder Joy", "Kinder Chocolate", "KitKat", "Snickers", "Mars", "Twix", "Bounty", "Galaxy", "Galaxy Jewels", "M&M's", "Maltesers", "Cadbury Dairy Milk", "Toblerone", "Ferrero Rocher", "Nutella B-ready", "Nutella", "Lion bar", "Milkybar", "Aero", "Smarties", "Skittles", "Haribo Goldbears", "Mentos", "Halls", "Trident gum", "Indomie Mi Goreng", "Maggi noodles", "Pop-Tarts", "Nature Valley bar", "Kellogg's Corn Flakes", "Coco Pops", "Cheerios", "Fitness cereal", "Quaker Oats", "Al Rawabi Laban", "Almarai Laban", "Almarai Milk", "Almarai Juice", "Almarai Croissant", "L'usine cake", "Mazoon Milk", "Nadec Laban", "Lacnor Juice", "Rani Float", "Barbican", "Vimto", "Sun Top", "Capri-Sun", "Tang", "Coca-Cola", "Coca-Cola Zero", "Pepsi", "Pepsi Diet", "7Up", "Mirinda", "Mountain Dew", "Fanta", "Sprite", "Schweppes", "Red Bull", "Monster Energy", "Sting Energy", "Power Horse", "Code Red", "Bison energy drink", "Lipton Ice Tea", "Nestea", "Fuze Tea", "Gatorade", "Powerade", "Aquafina", "Arwa water", "Masafi water", "Al Ain Water", "Mai Dubai water", "Oasis water", "Tanuf water", "Nestle Pure Life", "Evian", "Volvic", "Starbucks Frappuccino", "Nescafe Ready to Drink", "Lipton Yellow Label", "Milo", "Nesquik", "Activia", "Danone Yogurt", "Ben & Jerry's", "Magnum", "Baskin Robbins", "London Dairy", "Igloo ice cream", "Kiri cheese", "Puck cheese", "La Vache Qui Rit", "Peanuts", "Mixed nuts", "Dates", "Popcorn", "Rice cakes", "Protein bar", "Granola bar",
  "Omani halwa", "Khalas dates", "Khenaizi dates", "Fard dates", "Medjool dates", "Ajwa dates", "Sukkari dates", "Stuffed dates with almonds", "Date maamoul", "Luqaimat", "Baklava", "Kunafa",
  "Arabic coffee (qahwa)", "Karak tea", "Nescafe 3in1", "Iced latte", "Cappuccino", "Hot chocolate",
  "Banana", "Apple", "Orange", "Mango", "Watermelon", "Grapes", "Pomegranate", "Strawberries",
  "Skittles", "Toffee", "Werther's Original", "Chupa Chups", "Mentos Fruit", "Jelly beans", "Marshmallows", "Lotus Biscoff", "Marie biscuits", "Digestive Dark Chocolate", "Tuc crackers", "Ritz crackers", "Doritos Flamin' Hot", "Cornetto", "Snickers ice cream"];

window.SC_HALAL = {
  haram: [
    [["pork", "lard", "bacon", "ham", "gammon", "porcine", "pig fat", "pork fat"], "Comes from pigs, which are haram.", "pork"],
    [["alcohol", "ethanol", "wine", "beer", "rum", "brandy", "whisky", "whiskey", "liqueur", "sherry"], "Alcoholic ingredient, which is haram.", "alcohol"]
  ],
  doubtful: [
    [["gelatin", "gelatine", "e441"], "Often made from pork or non-halal animals unless it's certified halal.", "gelatin"],
    [["carmine", "cochineal", "e120"], "Red colour made from insects. Scholars differ on it.", "carmine"],
    [["e542", "bone phosphate"], "Made from animal bone, which may not be halal.", "bone"],
    [["e904", "shellac"], "Insect resin. Scholars differ on it.", "shellac"],
    [["animal fat", "animal shortening"], "The animal source isn't stated.", "animalfat"],
    [["rennet"], "Cheese enzyme that may come from non-halal animals.", "rennet"],
    [["l-cysteine", "e920"], "Can come from hair or feathers. Source unknown.", "cysteine"],
    [["wine vinegar"], "Most scholars consider it halal. Some disagree.", "vinegar"]
  ],
  verify: [["JAKIM halal portal (Malaysia)", "https://www.halal.gov.my"]]
};

/* Additives and chemicals worth knowing about. Only what food safety agencies (EFSA, WHO/IARC/JECFA, US FDA)
   or EU labelling law actually say, with a link. lv = how much it matters for each age: 2 avoid, 1 limit, 0 good to know.
   pen = points off the score (colours and sweeteners keep their own scoring in index.html). */
window.SC_ADDITIVES = [
  { id: "colours", codes: ["E102", "E104", "E110", "E122", "E124", "E129"], words: ["tartrazine", "quinoline yellow", "sunset yellow", "carmoisine", "azorubine", "ponceau 4r", "allura red"],
    name: { en: "Artificial colours", ar: "ألوان صناعية", ms: "Pewarna tiruan" }, lv: { kid: 2, teen: 2, adult: 0 }, pen: 0,
    en: "EU law makes packs with these colours carry a warning: may have an adverse effect on activity and attention in children.",
    ar: "يُلزم القانون الأوروبي العبوات التي تحتوي هذه الألوان بتحذير: قد تؤثر سلباً على نشاط الأطفال وانتباههم.",
    ms: "Undang-undang EU mewajibkan pek dengan pewarna ini membawa amaran: mungkin menjejaskan aktiviti dan tumpuan kanak-kanak.",
    src: { name: "EU Regulation 1333/2008, Annex V", url: "https://www.legislation.gov.uk/eur/2008/1333/annex/V" } },
  { id: "tio2", codes: ["E171"], words: ["titanium dioxide"],
    name: { en: "Titanium dioxide", ar: "ثاني أكسيد التيتانيوم", ms: "Titanium dioksida" }, lv: { kid: 2, teen: 2, adult: 2 }, pen: 15,
    en: "A white colour. Europe's food safety agency says it's no longer safe in food: damage to DNA can't be ruled out. Banned in EU food since 2022.",
    ar: "لون أبيض. تقول هيئة سلامة الغذاء الأوروبية إنه لم يعد آمناً في الطعام: لا يمكن استبعاد ضرره على الحمض النووي. ممنوع في أغذية الاتحاد الأوروبي منذ 2022.",
    ms: "Pewarna putih. Agensi keselamatan makanan Eropah kata ia tidak lagi selamat dalam makanan: kerosakan DNA tidak boleh diketepikan. Diharamkan dalam makanan EU sejak 2022.",
    src: { name: "EFSA: E171 no longer considered safe (2021)", url: "https://www.efsa.europa.eu/en/news/titanium-dioxide-e171-no-longer-considered-safe-when-used-food-additive" } },
  { id: "e127", codes: ["E127"], words: ["erythrosine", "red 3", "red no. 3"],
    name: { en: "Erythrosine (Red 3)", ar: "الإريثروسين (أحمر 3)", ms: "Eritrosin (Merah 3)" }, lv: { kid: 1, teen: 1, adult: 1 }, pen: 8,
    en: "The US is removing it from food by 2027 after it caused cancer in male rats. The FDA says that rat effect doesn't happen in people.",
    ar: "تزيله الولايات المتحدة من الأغذية بحلول 2027 بعد أن سبّب السرطان لذكور الفئران. وتقول FDA إن هذا التأثير لا يحدث في البشر.",
    ms: "AS mengeluarkannya daripada makanan menjelang 2027 selepas ia menyebabkan kanser pada tikus jantan. FDA kata kesan itu tidak berlaku pada manusia.",
    src: { name: "US FDA: FD&C Red No. 3 (2025)", url: "https://www.fda.gov/industry/color-additives/fdc-red-no-3" } },
  { id: "aspartame", codes: ["E951"], words: ["aspartame"],
    name: { en: "Aspartame", ar: "الأسبارتام", ms: "Aspartam" }, lv: { kid: 1, teen: 1, adult: 1 }, pen: 0,
    en: "WHO's cancer agency rates it 'possibly' cancer-causing (limited evidence). WHO's food experts say it's safe below 40 mg per kg of body weight a day. Not for people with PKU.",
    ar: "تصنّفه وكالة السرطان التابعة للصحة العالمية \"ربما\" مسبباً للسرطان (أدلة محدودة). ويقول خبراء الغذاء في المنظمة إنه آمن تحت 40 ملغ لكل كغ من وزن الجسم يومياً. غير مناسب لمرضى PKU.",
    ms: "Agensi kanser WHO menilainya 'mungkin' menyebabkan kanser (bukti terhad). Pakar makanan WHO kata ia selamat bawah 40 mg setiap kg berat badan sehari. Tidak sesuai untuk pesakit PKU.",
    src: { name: "WHO/IARC/JECFA: aspartame assessment (2023)", url: "https://www.who.int/news/item/14-07-2023-aspartame-hazard-and-risk-assessment-results-released" } },
  { id: "sweeteners", codes: ["E950", "E952", "E954", "E955", "E960", "E961", "E962", "E969"], words: ["acesulfame", "sucralose", "saccharin", "cyclamate", "steviol", "neotame", "advantame"],
    name: { en: "Sweeteners", ar: "مُحلّيات", ms: "Pemanis" }, lv: { kid: 1, teen: 1, adult: 1 }, pen: 0,
    en: "WHO advises not to use sweeteners to control weight. Long-term use may be linked to higher type 2 diabetes and heart disease risk in adults.",
    ar: "تنصح الصحة العالمية بعدم استخدام المحليات للتحكم بالوزن. وقد يرتبط استخدامها الطويل بزيادة خطر السكري من النوع الثاني وأمراض القلب لدى البالغين.",
    ms: "WHO menasihatkan jangan guna pemanis untuk kawal berat badan. Penggunaan jangka panjang mungkin dikaitkan dengan risiko diabetes jenis 2 dan penyakit jantung lebih tinggi pada orang dewasa.",
    src: { name: "WHO guideline on non-sugar sweeteners (2023)", url: "https://www.who.int/news/item/15-05-2023-who-advises-not-to-use-non-sugar-sweeteners-for-weight-control-in-newly-released-guideline" } },
  { id: "polyols", codes: ["E420", "E421", "E953", "E965", "E966", "E967", "E968"], words: ["sorbitol", "mannitol", "isomalt", "maltitol", "lactitol", "xylitol", "erythritol"],
    name: { en: "Sugar alcohols", ar: "كحولات سكرية", ms: "Alkohol gula" }, lv: { kid: 1, teen: 0, adult: 0 }, pen: 0,
    en: "Sweeteners that can cause tummy upset or diarrhoea if you eat a lot. EU packs with over 10% must warn about this.",
    ar: "محليات قد تسبب اضطراب المعدة أو الإسهال عند الإكثار منها. تُلزم العبوات الأوروبية التي تتجاوز 10% منها بالتحذير.",
    ms: "Pemanis yang boleh menyebabkan sakit perut atau cirit-birit jika makan banyak. Pek EU dengan lebih 10% mesti memberi amaran.",
    src: { name: "EU Regulation 1169/2011, Annex III", url: "https://www.legislation.gov.uk/eur/2011/1169/annex/III" } },
  { id: "nitrites", codes: ["E249", "E250", "E251", "E252"], words: ["sodium nitrite", "potassium nitrite", "sodium nitrate", "potassium nitrate"],
    name: { en: "Nitrites / nitrates", ar: "النتريت / النترات", ms: "Nitrit / nitrat" }, lv: { kid: 1, teen: 1, adult: 1 }, pen: 8,
    en: "Preservatives in processed meat. They can form nitrosamines, which cause cancer in animals. EFSA says nitrosamines in food are a health concern for all ages.",
    ar: "مواد حافظة في اللحوم المصنّعة. قد تُكوّن النيتروزامينات المسببة للسرطان في الحيوانات. تقول هيئة سلامة الغذاء الأوروبية إنها مصدر قلق صحي لكل الأعمار.",
    ms: "Pengawet dalam daging proses. Ia boleh membentuk nitrosamina yang menyebabkan kanser pada haiwan. EFSA kata nitrosamina dalam makanan membimbangkan untuk semua peringkat umur.",
    src: { name: "EFSA: nitrosamines in food raise a health concern (2023)", url: "https://www.efsa.europa.eu/en/news/nitrosamines-food-raise-health-concern" } },
  { id: "phosphates", codes: ["E338", "E339", "E340", "E341", "E343", "E450", "E451", "E452"], words: ["phosphoric acid", "diphosphate", "triphosphate", "polyphosphate", "sodium phosphate", "calcium phosphate", "potassium phosphate"],
    name: { en: "Phosphates", ar: "الفوسفات", ms: "Fosfat" }, lv: { kid: 1, teen: 1, adult: 0 }, pen: 0,
    en: "Found in colas and processed food. EFSA says children can go over the safe daily amount even on a normal diet. Not advised for people with kidney problems.",
    ar: "توجد في الكولا والأغذية المصنّعة. تقول هيئة سلامة الغذاء الأوروبية إن الأطفال قد يتجاوزون الكمية اليومية الآمنة حتى مع نظام غذائي عادي. لا يُنصح بها لمرضى الكلى.",
    ms: "Terdapat dalam kola dan makanan proses. EFSA kata kanak-kanak boleh melebihi jumlah harian selamat walaupun dengan diet biasa. Tidak disyorkan bagi pesakit buah pinggang.",
    src: { name: "EFSA: new advice on phosphates (2019)", url: "https://www.efsa.europa.eu/en/press/news/190612" } },
  { id: "glutamates", codes: ["E620", "E621", "E622", "E623", "E624", "E625"], words: ["monosodium glutamate", "msg", "glutamic acid"],
    name: { en: "MSG / glutamates", ar: "الغلوتامات (MSG)", ms: "MSG / glutamat" }, lv: { kid: 1, teen: 0, adult: 0 }, pen: 0,
    en: "Flavour enhancer in chips and noodles. EFSA says toddlers and children eating normal amounts can go over the safe daily limit.",
    ar: "مُحسّن نكهة في الشيبس والنودلز. تقول هيئة سلامة الغذاء الأوروبية إن الصغار والأطفال قد يتجاوزون الحد اليومي الآمن بكميات أكل عادية.",
    ms: "Penambah perisa dalam kerepek dan mi. EFSA kata kanak-kanak kecil dan kanak-kanak yang makan jumlah biasa boleh melebihi had harian selamat.",
    src: { name: "EFSA: safety of glutamates (2017)", url: "https://www.efsa.europa.eu/en/press/news/170712" } },
  { id: "sulphites", codes: ["E220", "E221", "E222", "E223", "E224", "E226", "E227", "E228"], words: ["sulphur dioxide", "sulfur dioxide", "metabisulphite", "metabisulfite", "sodium sulphite", "sodium sulfite"],
    name: { en: "Sulphites", ar: "الكبريتيت", ms: "Sulfit" }, lv: { kid: 0, teen: 0, adult: 0 }, pen: 0,
    en: "Preservative in dried fruit and juices. Can trigger wheezing or asthma attacks in sensitive people, so it must be labelled as an allergen.",
    ar: "مادة حافظة في الفواكه المجففة والعصائر. قد تسبب الأزيز أو نوبات الربو لدى الحساسين لها، لذا يجب ذكرها كمادة مسببة للحساسية.",
    ms: "Pengawet dalam buah kering dan jus. Boleh mencetuskan semput atau serangan asma pada orang yang sensitif, jadi ia mesti dilabel sebagai alergen.",
    src: { name: "Allergy UK: sulphites", url: "https://www.allergyuk.org/information-and-support/allergies/sulphites/" } }
];
