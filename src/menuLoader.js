const fs = require("fs");
const path = require("path");
const vm = require("vm");

const MENU_CANDIDATES = [
  path.join(__dirname, "..", "menu-data.js"),
  path.join(__dirname, "..", "..", "menu-data.js")
];

const MENU_PDF_CANDIDATES = [
  path.join(__dirname, "..", "assets", "Chatkara_Menu.pdf"),
  path.join(__dirname, "..", "..", "Chatkara_Menu.pdf")
];

let cachedMenu = null;

function getMenuPdfPath() {
  return MENU_PDF_CANDIDATES.find((p) => fs.existsSync(p)) || null;
}

function loadMenu() {
  if (cachedMenu) return cachedMenu;

  const menuPath = MENU_CANDIDATES.find((p) => fs.existsSync(p));
  if (!menuPath) {
    cachedMenu = { categories: [], items: [] };
    return cachedMenu;
  }

  const code = fs.readFileSync(menuPath, "utf8");
  const sandbox = {};
  vm.createContext(sandbox);
  vm.runInContext(
    `${code}\n;this.MENU_CATEGORIES = MENU_CATEGORIES; this.MENU_ITEMS = MENU_ITEMS;`,
    sandbox
  );

  cachedMenu = {
    categories: Array.isArray(sandbox.MENU_CATEGORIES) ? sandbox.MENU_CATEGORIES : [],
    items: Array.isArray(sandbox.MENU_ITEMS) ? sandbox.MENU_ITEMS : []
  };
  return cachedMenu;
}

const TOPIC_RULES = [
  { label: "Chicken", keywords: ["chicken", "murg", "dehati chicken", "चिकन"], categoryIds: ["main_chicken"] },
  { label: "Mutton", keywords: ["mutton", "keema", "मटन"], categoryIds: [] },
  { label: "Fish", keywords: ["fish", "machhli", "मछली"], categoryIds: [] },
  { label: "Egg", keywords: ["egg", "omelet", "bhujia", "bhurji", "अंडा"], categoryIds: [] },
  { label: "Paneer", keywords: ["paneer", "पनीर"], categoryIds: [] },
  { label: "Mushroom", keywords: ["mushroom", "मशरूम"], categoryIds: [] },
  { label: "Soya Chaap", keywords: ["soya", "chaap", "चाप"], categoryIds: [] },
  { label: "Soups", keywords: ["soup", "soups", "सूप"], categoryIds: ["soups"] },
  { label: "Rolls & Spring Rolls", keywords: ["roll", "rolls", "spring roll", "रोल"], categoryIds: ["rolls"] },
  { label: "Sandwiches & Burgers", keywords: ["sandwich", "sandwiches", "burger", "burgers", "सैंडविच", "बर्गर"], categoryIds: ["sandwiches_burgers"] },
  { label: "Pasta", keywords: ["pasta", "italian", "पास्ता"], categoryIds: ["italian"] },
  { label: "Pizza", keywords: ["pizza", "pizzas", "पिज्जा"], categoryIds: ["pizza"] },
  { label: "Tandoor & Kababs", keywords: ["tandoor", "tandoori", "kabab", "kebab", "tikka", "तंदूर", "कबाब"], categoryIds: ["tandoor_veg", "tandoor_nonveg"] },
  { label: "Indian Breads & Parathas", keywords: ["roti", "naan", "kulcha", "paratha", "parathas", "bread", "breads", "रोटी", "नान", "पराठा"], categoryIds: ["roti_breads"] },
  { label: "Salad, Papad & Raita", keywords: ["salad", "papad", "raita", "curd", "रायता", "सलाद", "पापड़"], categoryIds: ["salad_raita"] },
  { label: "Snacks & Fries", keywords: ["snack", "snacks", "pakoda", "french fry", "fries", "nuggets", "पकौड़ा"], categoryIds: ["snacks"] },
  { label: "Starters", keywords: ["starter", "starters", "manchurian", "chilli", "chilly", "lollipop", "स्टार्टर"], categoryIds: ["starters_veg", "starters_nonveg"] },
  { label: "Noodles & Fried Rice", keywords: ["noodles", "noodle", "chowmin", "chowmein", "fried rice", "hakka", "chopsy", "नूडल्स", "चाउमीन"], categoryIds: ["noodles_rice"] },
  { label: "Veg Main Course", keywords: ["sabji", "sabzi", "main course veg", "veg curry", "kaju", "kofta", "सब्जी"], categoryIds: ["main_veg"] },
  { label: "Dal", keywords: ["dal", "daal", "makhani", "tadka", "दाल"], categoryIds: [] },
  { label: "Biryani, Rice & Pulao", keywords: ["biryani", "pulao", "rice", "steamed rice", "jeera rice", "बिरयानी", "पुलाव", "चावल"], categoryIds: ["pulao_biryani"] },
  { label: "Combos & Thali Specials", keywords: ["combo", "combos", "thali", "thalis", "कॉम्बो", "थाली"], categoryIds: ["combos_thalis"] },
  { label: "Desserts", keywords: ["dessert", "desserts", "sweet", "sweets", "ice cream", "gulab jamun", "brownie", "मीठा", "मिठाई", "आइसक्रीम"], categoryIds: ["desserts"] },
  { label: "Drinks, Chai & Shakes", keywords: ["chai", "tea", "coffee", "drink", "drinks", "shake", "shakes", "mojito", "lassi", "mocktail", "beverage", "beverages", "चाय", "कॉफी", "शेक"], categoryIds: ["beverages"] }
];

function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function textMatchesKeyword(text, kw) {
  if (/[^\x00-\x7F]/.test(kw)) {
    return text.includes(kw);
  }
  return new RegExp(`(^|[^a-z0-9])${escapeRegex(kw)}([^a-z0-9]|$)`, "i").test(text);
}

function findFilteredMenuRequest(userMessage) {
  const raw = String(userMessage || "").trim();
  const q = raw.toLowerCase();
  if (!q) return null;

  const isExplicitFullMenu = /\b(full\s*menu|complete\s*menu|whole\s*menu|all\s*menu|entire\s*menu|menu\s*pdf|pdf\s*menu)\b|पूरा\s*मेन[य्]?[ूु]|फुल\s*मेन[य्]?[ूु]/i.test(q);
  if (isExplicitFullMenu) return null;

  const matchedTopics = TOPIC_RULES.filter((rule) =>
    rule.keywords.some((kw) => textMatchesKeyword(q, kw))
  );

  const wantsNonVegOnly = /\b(non[\s-]?veg)\b|नॉन[\s-]?वेज/i.test(q);
  const wantsVegOnly = !wantsNonVegOnly && /\b(veg|vegetarian)\b|वेज|शाकाहारी/i.test(q);

  if (matchedTopics.length === 0 && !wantsVegOnly && !wantsNonVegOnly) {
    return null;
  }

  // Must look like they are asking to see items/menu/options (not a short thank-you or table booking).
  const isListOrCategoryAsk =
    /\b(only|just|sirf|menu|items?|dishes?|list|show|send|share|give|want|need|available|options?|price|prices|rates?|rate|bhejo|dikhao|batao|chahiye|hai|milta|ka|ke|ki)\b|सिर्फ|केवल|मेन्यू|मेनू|आइटम|लिस्ट|भेजो|दिखाओ|बताओ|चाहिए|क्या/i.test(
      q
    ) || raw.split(/\s+/).length <= 5;

  if (!isListOrCategoryAsk) return null;

  const { items, categories } = loadMenu();
  const categoryNameMap = new Map(categories.map((c) => [c.id, c.name]));

  let filtered = items.filter((item) => {
    if (wantsNonVegOnly && item.type !== "nonveg") return false;
    if (wantsVegOnly && item.type !== "veg") return false;

    if (matchedTopics.length === 0) return true;

    const itemNameLower = item.name.toLowerCase();
    const itemDescLower = String(item.desc || "").toLowerCase();

    return matchedTopics.some((topic) => {
      if (topic.categoryIds.includes(item.category)) return true;
      return topic.keywords.some(
        (kw) => !/[^\x00-\x7F]/.test(kw) && (textMatchesKeyword(itemNameLower, kw) || textMatchesKeyword(itemDescLower, kw))
      );
    });
  });

  // Narrow sub-queries cleanly (e.g. "chicken soup", "veg pizza", "veg starters")
  if (matchedTopics.some((t) => t.label === "Soups") && matchedTopics.some((t) => t.label === "Chicken")) {
    filtered = filtered.filter((i) => i.category === "soups" && i.type === "nonveg");
  } else if (matchedTopics.some((t) => t.label === "Rolls & Spring Rolls") && matchedTopics.some((t) => t.label === "Chicken")) {
    filtered = filtered.filter((i) => i.category === "rolls" && /chicken/i.test(i.name));
  } else if (matchedTopics.some((t) => t.label === "Pizza") && matchedTopics.some((t) => t.label === "Chicken")) {
    filtered = filtered.filter((i) => i.category === "pizza" && /chicken/i.test(i.name));
  } else if (matchedTopics.some((t) => t.label === "Starters") && matchedTopics.some((t) => t.label === "Chicken")) {
    filtered = filtered.filter((i) => i.category === "starters_nonveg" && /chicken/i.test(i.name));
  } else if (matchedTopics.some((t) => t.label === "Noodles & Fried Rice") && matchedTopics.some((t) => t.label === "Chicken")) {
    filtered = filtered.filter((i) => i.category === "noodles_rice" && /chicken/i.test(i.name));
  } else if (matchedTopics.some((t) => t.label === "Biryani, Rice & Pulao") && /\bbiryani\b|बिरयानी/i.test(q)) {
    filtered = filtered.filter((i) => /biryani/i.test(i.name));
  } else if (matchedTopics.some((t) => t.label === "Tandoor & Kababs") && matchedTopics.some((t) => t.label === "Paneer")) {
    filtered = filtered.filter((i) => /paneer/i.test(i.name) && (i.category === "tandoor_veg" || /tikka|kabab/i.test(i.name)));
  }

  if (filtered.length === 0) return null;

  // If user is asking about one very specific dish price ("chicken biryani kitne ki hai"), let concise AI reply answer naturally.
  const isBroadFilter =
    filtered.length >= 2 &&
    (/\b(only|just|sirf|all|items?|dishes?|menu|list|options?|sab|sabhi|chahiye|dikhao|bhejo|show|kya\s*kya)\b|सिर्फ|केवल|मेन्यू|मेनू|आइटम|लिस्ट|भेजो|दिखाओ|चाहिए|क्या[\s-]*क्या/i.test(
      q
    ) ||
      raw.split(/\s+/).length <= 4);

  if (!isBroadFilter) return null;

  const topicLabels = matchedTopics.map((t) => t.label);
  const titleParts = [];
  if (wantsVegOnly) titleParts.push("Veg");
  if (wantsNonVegOnly) titleParts.push("Non-Veg");
  if (topicLabels.length > 0) titleParts.push(topicLabels.join(" & "));
  const title = titleParts.join(" ") || "Selected";

  return {
    title,
    items: filtered,
    categoryNameMap
  };
}

function isFullMenuRequest(userMessage) {
  const q = String(userMessage || "").trim().toLowerCase();
  if (!q) return false;

  const isExplicitFullMenu = /\b(full\s*menu|complete\s*menu|whole\s*menu|all\s*menu|entire\s*menu|menu\s*pdf|pdf\s*menu)\b|पूरा\s*मेन[य्]?[ूु]|फुल\s*मेन[य्]?[ूु]/i.test(q);
  if (isExplicitFullMenu) return true;

  const asksMenuOrList =
    /\b(menu|menue|rate\s*card|price\s*list|food\s*list|dishes\s*list|all\s*items|all\s*dishes|what\s+food|what\s+do\s+you\s+(serve|have)|dishes\s+available)\b|क[्य]?[ा]?\s*क[्य]?[ा]?\s*(खाना|ह[ैे]|मिलत[ाे]|मिल\s*रहा|बना|रखत[ेा])|\bkya[\s-]*kya\b[\s\S]{0,25}\b(khana|khane|hai|milta|mil\s*raha|banta|dish|dishes)\b|khane\s*mein\s*kya|yahan\s*kya\s*(milta|mil\s*raha)|मेन्यू|मेनू|रेट\s*लिस्ट/i.test(
      q
    );
  if (!asksMenuOrList) return false;

  // If they asked for a specific item/category ("sirf chicken ka menu", "veg starters menu"), do filtered items instead of PDF.
  if (findFilteredMenuRequest(userMessage)) return false;

  return true;
}

const MENU_STOPWORDS = new Set([
  "the", "and", "for", "with", "from", "this", "that", "these", "those",
  "what", "where", "when", "why", "who", "how", "which", "whose", "whom",
  "are", "was", "were", "will", "would", "can", "could", "should", "have", "has", "had",
  "you", "your", "yours", "they", "their", "our", "ours", "her", "his", "its",
  "located", "location", "address", "place", "timing", "timings", "hours", "open", "close",
  "today", "tonight", "tomorrow", "now", "here", "there", "please", "pls",
  "restaurant", "chatkara", "hotel", "food", "dish", "dishes", "item", "items", "menu",
  "want", "need", "like", "give", "send", "show", "tell", "know", "about", "some", "any",
  "yes", "nope", "nahi", "haan", "han", "ok", "okay", "thanks", "thank", "bye", "sir", "bro",
  "hai", "hain", "kya", "kaun", "kon", "kahan", "kaha", "kab", "kaise", "kyu", "kyun",
  "mein", "par", "liye", "wala", "wali", "wale", "yahan", "yaha", "wahan", "abhi",
  "mil", "raha", "rahi", "rahe", "milta", "milti", "chahiye", "batao", "batayein", "bhejo", "dikhao",
  "khana", "khane", "karo", "karna", "karein", "dena", "lena", "hoga", "hum", "aap", "tum", "main"
]);

function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/**
 * Find up to `limit` menu items relevant to a customer's query text.
 */
function searchMenu(query, limit = 12) {
  const { items, categories } = loadMenu();
  const q = String(query || "")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]+/gu, " ")
    .trim();
  if (!q) return [];

  const tokens = q
    .split(/\s+/)
    .filter((t) => t.length >= 3 && !MENU_STOPWORDS.has(t));
  if (tokens.length === 0) return [];

  const categoryMap = new Map(categories.map((c) => [c.id, c.name.toLowerCase()]));
  const phraseMatch = tokens.join(" ");

  const scored = [];
  for (const item of items) {
    const haystack = `${item.name} ${item.desc} ${item.type} ${
      categoryMap.get(item.category) || ""
    }`.toLowerCase();

    let score = 0;
    if (phraseMatch.length >= 4 && haystack.includes(phraseMatch)) score += 10;
    for (const token of tokens) {
      const wordRe = new RegExp(`(?:^|[^a-z0-9])${escapeRegex(token)}(?:$|[^a-z0-9])`);
      if (wordRe.test(haystack)) score += 4;
    }
    if (score >= 4) {
      scored.push({ item, score });
    }
  }

  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, limit).map((entry) => entry.item);
}

function getMenuSummary() {
  const { categories, items } = loadMenu();
  const categoryNames = categories
    .filter((c) => c.id !== "all")
    .map((c) => c.name)
    .join(", ");
  return {
    totalDishes: items.length,
    categoryNames
  };
}

module.exports = {
  loadMenu,
  searchMenu,
  getMenuSummary,
  getMenuPdfPath,
  findFilteredMenuRequest,
  isFullMenuRequest
};
