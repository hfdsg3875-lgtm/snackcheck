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
  { name: "Nestlé", level: 2, terms: ["Nestle", "Nestlé", "KitKat", "Kit Kat", "Milo", "Nescafe", "Nescafé", "Maggi", "Nesquik", "Smarties", "Cerelac", "Nestum", "Koko Krunch", "Polo", "Nestle Pure Life", "Pure Life", "Perrier", "San Pellegrino", "S.Pellegrino", "Acqua Panna", "Aero", "Quality Street", "Coffee-mate", "Coffee Mate", "Nido", "Milkybar"],
    why: "Owns Israeli food company Osem. On the Arab League's boycott list since 2006.",
    sources: [["mynow", "Widely boycotted in Malaysia, though not on the official BDS list."]] },
  { name: "Starbucks", level: 2, terms: ["Starbucks"], why: "Large grassroots boycott in Malaysia and the Gulf.",
    sources: [["newarab", "BDS Malaysia had not confirmed a position on Starbucks."]] },
  { name: "KFC", level: 2, terms: ["KFC"], why: "Large grassroots boycott in Malaysia.",
    sources: [["star", "BDS has clarified that KFC has never been on its boycott list."]] },
  { name: "Unilever", level: 1, terms: ["Unilever", "Knorr"], why: "Named on viral social-media boycott lists.", sources: [["scmp", "Viral list of 121 brands. SCMP notes some of these lists are unreliable."]] },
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
  { terms: ["Tiffany"], country: { en: "the UAE", ar: "الإمارات", ms: "UAE" } }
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
  ["medicine", ["paracetamol", "panadol", "adol", "ibuprofen", "brufen", "aspirin", "antibiotic", "antibiotics", "cough syrup", "medicine", "pills", "painkiller", "painkillers"]]
];

/* Popular snacks and drinks in Oman, the Gulf and worldwide: used for search suggestions and to help the AI recognise packs.
   Names only. Nutrition always comes from the pack, Open Food Facts or the AI, never from this list. */
window.SC_CATALOG = ["Oman Chips Chilli", "Oman Chips Salt", "Oman Chips Cheese", "Lay's Classic", "Lay's Salt & Vinegar", "Lay's Chili", "Lay's Ketchup", "Lay's Cheese", "Doritos Nacho Cheese", "Doritos Sweet Chili", "Cheetos Crunchy", "Cheetos Flamin' Hot", "Pringles Original", "Pringles Sour Cream & Onion", "Pringles Hot & Spicy", "Takis Fuego", "Ruffles", "Kurkure", "Bugles", "Bake Rolls", "7 Days Croissant", "Tiffany Break", "Tiffany Biscuits", "Oreo", "Chips Ahoy", "Digestive biscuits", "Mcvitie's Digestive", "Loacker Wafers", "Kinder Bueno", "Kinder Joy", "Kinder Chocolate", "KitKat", "Snickers", "Mars", "Twix", "Bounty", "Galaxy", "Galaxy Jewels", "M&M's", "Maltesers", "Cadbury Dairy Milk", "Toblerone", "Ferrero Rocher", "Nutella B-ready", "Nutella", "Lion bar", "Milkybar", "Aero", "Smarties", "Skittles", "Haribo Goldbears", "Mentos", "Halls", "Trident gum", "Indomie Mi Goreng", "Maggi noodles", "Pop-Tarts", "Nature Valley bar", "Kellogg's Corn Flakes", "Coco Pops", "Cheerios", "Fitness cereal", "Quaker Oats", "Al Rawabi Laban", "Almarai Laban", "Almarai Milk", "Almarai Juice", "Almarai Croissant", "L'usine cake", "Mazoon Milk", "Nadec Laban", "Lacnor Juice", "Rani Float", "Barbican", "Vimto", "Sun Top", "Capri-Sun", "Tang", "Coca-Cola", "Coca-Cola Zero", "Pepsi", "Pepsi Diet", "7Up", "Mirinda", "Mountain Dew", "Fanta", "Sprite", "Schweppes", "Red Bull", "Monster Energy", "Sting Energy", "Power Horse", "Code Red", "Bison energy drink", "Lipton Ice Tea", "Nestea", "Fuze Tea", "Gatorade", "Powerade", "Aquafina", "Arwa water", "Masafi water", "Al Ain Water", "Mai Dubai water", "Oasis water", "Tanuf water", "Nestle Pure Life", "Evian", "Volvic", "Starbucks Frappuccino", "Nescafe Ready to Drink", "Lipton Yellow Label", "Milo", "Nesquik", "Activia", "Danone Yogurt", "Ben & Jerry's", "Magnum", "Baskin Robbins", "London Dairy", "Igloo ice cream", "Kiri cheese", "Puck cheese", "La Vache Qui Rit", "Peanuts", "Mixed nuts", "Dates", "Popcorn", "Rice cakes", "Protein bar", "Granola bar"];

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
