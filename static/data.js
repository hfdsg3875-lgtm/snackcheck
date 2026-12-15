/* Boycott + halal reference data for Snack Check.
   Every boycott entry names its sources. Update the dates when you refresh a list. */
window.SC_LIST_DATE = "2026-12-14";
window.SC_SOURCES = {
  bds: { name: "BDS movement: official boycott guide", url: "https://bdsmovement.net/Guide-to-BDS-Boycott", date: "Guide published Dec 2024, checked Dec 2026" },
  ec: { name: "Ethical Consumer: Palestine boycott list", url: "https://www.ethicalconsumer.org/ethical-campaigns-boycotts/palestine-boycott-list", date: "Published Dec 2024, updated Jan 2025" },
  un26: { name: "UN Human Rights Office settlements database (Sept 2026 update), as reported by Israel Hayom", url: "https://www.israelhayom.com/2026/09/26/catastrophic-this-is-only-the-beginning-israeli-businesses-react-to-un-blacklist/", date: "25 Sep 2026" },
  un25: { name: "UN Human Rights Office settlements database (2025 update)", url: "https://www.un.org/unispal/?p=311828", date: "26 Sep 2025, still listed in 2026 update" },
  mynow: { name: "MalaysiaNow report on boycotted brands", url: "https://www.malaysianow.com/news/2025/09/08/brands-targeted-by-anti-israel-boycott-getting-new-lease-of-life-from-rm100-sara-aid", date: "8 Sep 2025" },
  star: { name: "The Star (Malaysia): Boycott hits the bottom line", url: "https://www.thestar.com.my/business/business-news/2024/12/16/boycott-hits-the-bottom-line", date: "16 Dec 2024" },
  newarab: { name: "The New Arab: Starbucks Malaysia store closures", url: "https://www.newarab.com/news/gaza-boycott-forces-starbucks-malaysia-close-stores", date: "20 Nov 2024" },
  scmp: { name: "South China Morning Post: viral Indonesian boycott list", url: "https://www.scmp.com/week-asia/people/article/3240503/anti-israel-boycotts-indonesia-hit-mcdonalds-pringles-malaysians-quit-singapores-grab-over-gaza-war", date: "Nov 2023" }
};

/* level 3 = on an official list (BDS, Ethical Consumer, UN database)
   level 2 = linked through a parent company, or a large grassroots campaign
   level 1 = only on viral social-media lists (unverified) */
window.SC_BOYCOTT = [
  { name: "Coca-Cola", level: 3, terms: ["Coca-Cola", "Coca Cola", "Coke", "Sprite", "Fanta", "Powerade", "Minute Maid", "Dasani", "Smartwater", "Glaceau", "Costa Coffee", "Innocent", "Honest Tea", "Schweppes"],
    why: "Accused of involvement in illegal Israeli settlements.",
    sources: [["bds", "Organic boycott target: BDS supports the grassroots boycott."], ["ec", "Level 1 brand. Lists Fanta, Sprite, Powerade, Costa Coffee, Innocent and others as Coca-Cola brands."]],
    note: "Schweppes is owned by Coca-Cola in many countries but not all. Check the pack." },
  { name: "SodaStream", level: 3, terms: ["SodaStream"], why: "Accused of exploiting Bedouin workers at its Negev factory.",
    sources: [["bds", "Consumer boycott priority target."], ["ec", "Level 1 brand."]] },
  { name: "PepsiCo", level: 2, terms: ["PepsiCo", "Pepsi", "Lay's", "Lays", "Doritos", "Cheetos", "Ruffles", "Mountain Dew", "Mirinda", "Quaker", "Sabra", "Walkers", "Twisties"],
    why: "PepsiCo owns SodaStream, a BDS priority target.",
    sources: [["bds", "Lists SodaStream as a priority target. BDS targets SodaStream itself, not every PepsiCo brand."]],
    note: "Many shoppers boycott all PepsiCo brands because of the link. That's your choice, so this shows as linked, not listed." },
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
  { name: "Nestlé", level: 2, terms: ["Nestle", "Nestlé", "KitKat", "Kit Kat", "Milo", "Nescafe", "Nescafé", "Maggi", "Nesquik", "Smarties", "Cerelac", "Nestum", "Koko Krunch", "Polo"],
    why: "Owns Israeli food company Osem. On the Arab League's boycott list since 2006.",
    sources: [["mynow", "Widely boycotted in Malaysia, though not on the official BDS list."]] },
  { name: "Starbucks", level: 2, terms: ["Starbucks"], why: "Large grassroots boycott in Malaysia and the Gulf.",
    sources: [["newarab", "BDS Malaysia had not confirmed a position on Starbucks."]] },
  { name: "KFC", level: 2, terms: ["KFC"], why: "Large grassroots boycott in Malaysia.",
    sources: [["star", "BDS has clarified that KFC has never been on its boycott list."]] },
  { name: "Unilever", level: 1, terms: ["Unilever", "Knorr"], why: "Named on viral social-media boycott lists.", sources: [["scmp", "Viral list of 121 brands. SCMP notes some of these lists are unreliable."]] },
  { name: "Pringles", level: 1, terms: ["Pringles"], why: "Named on viral social-media boycott lists.", sources: [["scmp", "Viral list of 121 brands. SCMP notes some of these lists are unreliable."]] }
];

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
