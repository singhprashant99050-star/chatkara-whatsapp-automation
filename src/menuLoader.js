const fs = require("fs");
const path = require("path");
const vm = require("vm");

const MENU_CANDIDATES = [
  path.join(__dirname, "..", "menu-data.js"),
  path.join(__dirname, "..", "..", "menu-data.js")
];

let cachedMenu = null;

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
  // menu-data.js uses top-level `const MENU_CATEGORIES` and `const MENU_ITEMS`.
  // Expose them onto sandbox properties after evaluating in the VM context.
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

/**
 * Find up to `limit` menu items relevant to a customer's query text.
 */
function searchMenu(query, limit = 12) {
  const { items, categories } = loadMenu();
  const q = String(query || "").toLowerCase().trim();
  if (!q) return items.slice(0, limit);

  const tokens = q.split(/\s+/).filter((t) => t.length >= 2);
  const categoryMap = new Map(categories.map((c) => [c.id, c.name.toLowerCase()]));

  const scored = [];
  for (const item of items) {
    const haystack = `${item.name} ${item.desc} ${item.type} ${
      categoryMap.get(item.category) || ""
    }`.toLowerCase();

    let score = 0;
    if (haystack.includes(q)) score += 10;
    for (const token of tokens) {
      if (haystack.includes(token)) score += 3;
    }
    if (score > 0) {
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
  getMenuSummary
};
