import { recipes } from '../data/recipes.js';
import { byId } from '../data/ingredients.js';

// Diets nest: whatever is vegan is also vegetarian, and so on.
const DIET_RANK = { vegan: 0, vegetarian: 1, pescatarian: 2, any: 3 };
export const MAX_MISSING = 3;

// 'rice 75g' -> { id: 'rice', qty: 75, unit: 'g' }
function parseItem(text) {
  const m = text.trim().match(/^([a-z]+)\s+([\d.]+)\s*([a-z]*)$/);
  if (!m || !byId[m[1]]) throw new Error(`Bad ingredient line: "${text}"`);
  return { id: m[1], qty: Number(m[2]), unit: m[3] };
}
const parseLine = line => line.split('|').map(parseItem);

// Parsed once: every line, needed or extra, is a list of options ("a | b").
const parsed = recipes.map(r => ({
  ...r,
  needs: r.needs.map(parseLine),
  extras: r.extras.map(parseLine),
}));

// How many recipes each ingredient appears in. An ingredient in fewer than two recipes
// stays out of the tray and search, so nothing you stick on the door ever does nothing.
export const MIN_RECIPES = 2;
export const usage = {};
for (const r of parsed) {
  const ids = new Set([...r.needs, ...r.extras].flat().map(o => o.id));
  for (const id of ids) usage[id] = (usage[id] ?? 0) + 1;
}
export const isCovered = id => (usage[id] ?? 0) >= MIN_RECIPES;

// Finds ingredients by name or any other name they go by (courgette finds zucchini).
export function matchesSearch(ingredient, query) {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  return [ingredient.name, ...ingredient.synonyms].some(n => n.toLowerCase().includes(q));
}

export function fits(item, { diet = 'any', lowCarb = false }) {
  const ing = byId[item.id];
  return DIET_RANK[ing.diet] <= DIET_RANK[diet] && !(lowCarb && ing.carb);
}

// Works out what you have, what you'd buy and which extras you can add,
// for one recipe, one kitchen and one set of restrictions. Null if the
// restrictions rule the dish out entirely.
export function analyze(recipe, kitchen, rules) {
  const have = [];
  const missing = [];
  for (const options of recipe.needs) {
    const allowed = options.filter(o => fits(o, rules));
    if (!allowed.length) return null;
    const owned = allowed.find(o => kitchen.has(o.id));
    if (owned) have.push(owned);
    else missing.push(allowed[0]);
  }
  const extras = [];
  for (const options of recipe.extras) {
    const owned = options.find(o => kitchen.has(o.id) && fits(o, rules) && !have.some(h => h.id === o.id));
    if (owned) extras.push(owned);
  }
  return { recipe, have, missing, extras };
}

// The two result tabs: dishes you can make now, and ones a short shop away.
export function findDishes(kitchenIds, { meal, diet, lowCarb, time }) {
  const kitchen = new Set(kitchenIds);
  const rules = { diet, lowCarb };
  const matches = parsed
    .filter(r => r.meals.includes(meal) && r.time <= time)
    .map(r => analyze(r, kitchen, rules))
    .filter(Boolean);

  const used = m => m.have.length + m.extras.length;
  const ready = matches
    .filter(m => m.missing.length === 0)
    .sort((a, b) => used(b) - used(a) || a.recipe.time - b.recipe.time);
  const shop = matches
    .filter(m => m.missing.length > 0 && m.missing.length <= MAX_MISSING)
    .sort((a, b) => a.missing.length - b.missing.length || used(b) - used(a));
  return { ready, shop };
}

// What a dish is suitable for, worked out from its ingredients.
export function labels(match) {
  const items = [...match.have, ...match.missing, ...match.extras];
  const strictest = Math.max(...items.map(i => DIET_RANK[byId[i.id].diet]));
  const diet = strictest === 0 ? 'Vegan' : strictest === 1 ? 'Vegetarian' : null;
  const lowCarb = !items.some(i => byId[i.id].carb);
  return [diet, lowCarb ? 'Low-carb' : null].filter(Boolean);
}

// Scales a one-person amount and rounds it to something you'd actually measure.
export function scale(item, people) {
  const ing = byId[item.id];
  const raw = item.qty * people;
  let qty;
  if (item.unit === 'g' || item.unit === 'ml') qty = Math.max(5, Math.round(raw / (raw < 100 ? 5 : 10)) * (raw < 100 ? 5 : 10));
  else if (item.unit === 'tbsp' || item.unit === 'tsp') qty = Math.max(0.5, Math.round(raw * 2) / 2);
  else if (ing.whole || item.unit) qty = Math.max(1, Math.round(raw));
  else qty = Math.max(0.25, Math.round(raw * 4) / 4); // halves and quarters of a lemon or an onion
  return { ...item, qty };
}

const FRACTIONS = { 0.25: '¼', 0.5: '½', 0.75: '¾' };
const UNIT_WORDS = { clove: ['clove', 'cloves'], slice: ['slice', 'slices'], can: ['can', 'cans'], tbsp: ['tbsp', 'tbsp'], tsp: ['tsp', 'tsp'] };

function formatNumber(n) {
  const whole = Math.floor(n);
  const frac = FRACTIONS[Math.round((n - whole) * 100) / 100];
  if (!frac) return String(n);
  return whole ? `${whole}${frac}` : frac;
}

// { qty: 2, unit: 'clove' } -> "2 cloves"; { qty: 200, unit: 'g' } -> "200 g"; { qty: 0.5 } -> "½"
export function formatAmount({ qty, unit }) {
  const n = formatNumber(qty);
  if (!unit) return n;
  if (unit === 'g' || unit === 'ml') return `${n} ${unit}`;
  const [one, many] = UNIT_WORDS[unit] ?? [unit, unit];
  return `${n} ${qty > 1 ? many : one}`;
}

// Meal suggested by the clock, so most people never need to change it.
export function mealForHour(hour) {
  if (hour >= 5 && hour < 10) return 'breakfast';
  if (hour >= 10 && hour < 12) return 'brunch';
  if (hour >= 12 && hour < 16) return 'lunch';
  return 'dinner';
}

// Every recipe line must parse; surfaced at load so a typo can't hide.
export const RECIPE_COUNT = parsed.length;
