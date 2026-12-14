import { recipes } from '../data/recipes.js';
import { byId, BASICS } from '../data/ingredients.js';

const BASIC_SET = new Set(BASICS);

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
const parsedById = Object.fromEntries(parsed.map(r => [r.id, r]));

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
  return [ingredient.name, ingredient.plural, ...ingredient.synonyms].some(n => n.toLowerCase().includes(q));
}

export function fits(item, { diet = 'any', lowCarb = false }) {
  const ing = byId[item.id];
  return DIET_RANK[ing.diet] <= DIET_RANK[diet] && !(lowCarb && ing.carb);
}

// Kitchen swaps any cook would make without a second thought. When a dish needs one of
// these and you have the stand-in, the dish counts as ready, and the recipe says so.
export const SWAPS = {
  cream: ['milk'], sourcream: ['greekyogurt', 'yogurt', 'labneh'], greekyogurt: ['yogurt', 'labneh'],
  yogurt: ['greekyogurt', 'labneh'], labneh: ['greekyogurt'], mayo: ['greekyogurt', 'yogurt'],
  lime: ['lemon'], lemon: ['lime'], shallot: ['onion', 'redonion'], redonion: ['onion', 'shallot'],
  onion: ['redonion', 'shallot'], greenonion: ['onion', 'chives'], cherrytomato: ['tomato'], tomato: ['cherrytomato'],
  cannedtomato: ['tomato'], baguette: ['bread'], bread: ['baguette'], pita: ['tortillas', 'bread'], tortillas: ['pita'],
  ricotta: ['cottage'], cottage: ['ricotta'], feta: ['goatcheese'], goatcheese: ['feta'],
  mozzarella: ['cheddar'], cheddar: ['mozzarella'], parmesan: ['cheddar'],
  honey: ['maple', 'silan'], maple: ['honey', 'silan'], silan: ['honey', 'maple'],
  cilantro: ['parsley'], parsley: ['cilantro'], milk: ['plantmilk'], plantmilk: ['milk'],
  chicken: ['thighs', 'turkey'], thighs: ['chicken'], turkey: ['chicken'],
  groundturkey: ['groundchicken', 'beef'], groundchicken: ['groundturkey', 'beef'], beef: ['groundlamb', 'groundturkey'],
  whitefish: ['salmon'], noodles: ['ricenoodles'], ricenoodles: ['noodles'], rice: ['brownrice'], brownrice: ['rice'],
  spinach: ['kale'], kale: ['spinach'], arugula: ['lettuce', 'spinach'], lettuce: ['arugula'],
};

// Works out what you have, what you'd buy and which extras you can add, for one recipe,
// one kitchen and one set of restrictions. Null if the restrictions rule the dish out.
// A swapped item is in `have` with `swapFor` set to what the recipe asked for.
export function analyze(recipe, kitchen, rules) {
  const have = [];
  const missing = [];
  for (const options of recipe.needs) {
    const allowed = options.filter(o => fits(o, rules));
    if (!allowed.length) return null;
    const owned = allowed.find(o => kitchen.has(o.id));
    if (owned) { have.push(owned); continue; }
    const swap = allowed
      .flatMap(o => (SWAPS[o.id] ?? []).map(id => ({ ...o, id, swapFor: o.id })))
      .find(s => kitchen.has(s.id) && fits(s, rules) && !have.some(h => h.id === s.id));
    if (swap) have.push(swap);
    else missing.push(allowed[0]);
  }
  const extras = [];
  for (const options of recipe.extras) {
    const owned = options.find(o => kitchen.has(o.id) && fits(o, rules) && !have.some(h => h.id === o.id));
    if (owned) extras.push(owned);
  }
  return { recipe, have, missing, extras, swaps: have.filter(h => h.swapFor) };
}

// Each set of three notes shows different kinds of dish (by their sketch), so the first
// three are never three egg pans. Order within kinds is kept.
function vary(list, size = 3) {
  const rest = [...list];
  const out = [];
  while (rest.length) {
    const page = out.slice(out.length - (out.length % size));
    const kinds = new Set(page.map(m => m.recipe.doodle));
    const i = rest.findIndex(m => !kinds.has(m.recipe.doodle));
    out.push(...rest.splice(i === -1 ? 0 : i, 1));
  }
  return out;
}

// The two result tabs: dishes you can make now, and ones a short shop away.
export function findDishes(kitchenIds, { meal, diet, lowCarb, time }) {
  const kitchen = new Set(kitchenIds);
  const rules = { diet, lowCarb };
  const matches = parsed
    .filter(r => r.meals.includes(meal) && r.time <= time)
    .map(r => analyze(r, kitchen, rules))
    .filter(Boolean);

  // How much of your kitchen a dish uses. What you added yourself counts double the basics,
  // so a dish built on your chicken and broccoli comes before plain eggs on toast. Optional
  // extras count up to three, so a long list of nice-to-haves doesn't win every time.
  const weight = i => (BASIC_SET.has(i.id) ? 1 : 2);
  const sum = list => list.reduce((total, i) => total + weight(i), 0);
  const used = m => sum(m.have) + sum([...m.extras].sort((a, b) => weight(b) - weight(a)).slice(0, 3));
  // A recipe's first meal is where it fits best: an omelette can be lunch, but real lunch
  // dishes come first at lunch.
  const offMeal = m => (m.recipe.meals[0] === meal ? 0 : 1);
  const ready = matches
    .filter(m => m.missing.length === 0)
    .sort((a, b) => offMeal(a) - offMeal(b) || a.swaps.length - b.swaps.length || used(b) - used(a) || a.recipe.time - b.recipe.time);
  const shop = matches
    .filter(m => m.missing.length > 0 && m.missing.length <= MAX_MISSING)
    .sort((a, b) => offMeal(a) - offMeal(b) || a.missing.length - b.missing.length || used(b) - used(a));
  return { ready: vary(ready), shop: vary(shop) };
}

// The single items that would turn the most "Quick shop" dishes into "Ready now" ones:
// [{ id: 'eggs', dishes: [match, ...] }, ...], most dishes first.
export function oneAway(shop, limit = 3) {
  const byItem = new Map();
  for (const m of shop) {
    if (m.missing.length !== 1) continue;
    const { id } = m.missing[0];
    byItem.set(id, [...(byItem.get(id) ?? []), m]);
  }
  return [...byItem].map(([id, dishes]) => ({ id, dishes })).sort((a, b) => b.dishes.length - a.dishes.length).slice(0, limit);
}

// One recipe against your kitchen, whatever the meal and time (used to reopen a recipe).
export function matchRecipe(id, kitchenIds, { diet = 'any', lowCarb = false } = {}) {
  const r = parsedById[id];
  if (!r) return null;
  return analyze(r, new Set(kitchenIds), { diet, lowCarb }) ?? analyze(r, new Set(kitchenIds), { diet: 'any', lowCarb: false });
}

// The one or two ingredients that make a dish yours: not the basics, not the pantry.
export function highlights(match) {
  const plain = new Set([...BASICS, 'milk', 'plantmilk', 'stock', 'soy', 'tomatopaste']);
  const pick = [...match.have, ...match.extras]
    .filter(i => !plain.has(i.id) && byId[i.id].cat !== 'pantry' && byId[i.id].cat !== 'herbs');
  return pick.slice(0, 2).map(i => byId[i.id].plural.toLowerCase());
}

// The dish's name. Flexible recipes name themselves after what you have: '{0} soup' with a
// carrot is "Carrot soup" ({0} is the first line of needs, {1} the second). Some ingredients
// go by a shorter word in a dish's name: "Chicken stir-fry", not "Chicken breast stir-fry".
const NAME_WORD = {
  chicken: 'Chicken', thighs: 'Chicken', beef: 'Beef', groundlamb: 'Lamb', groundturkey: 'Turkey',
  groundchicken: 'Chicken', asparagus: 'Asparagus', tuna: 'Tuna',
};
export function dishName(match) {
  const { recipe } = match;
  if (!recipe.name.includes('{')) return recipe.name;
  return recipe.name.replace(/\{(\d)\}/g, (_, n, at) => {
    const options = recipe.needs[n];
    const chosen = [...match.have, ...match.missing].find(h => options.some(o => o.id === (h.swapFor ?? h.id)));
    const id = (chosen ?? options[0]).id;
    const word = NAME_WORD[id] ?? singular(byId[id].name);
    return at === 0 ? word : word.toLowerCase();
  });
}

// What a dish is suitable for, worked out from its ingredients.
export function labels(match) {
  const items = [...match.have, ...match.missing, ...match.extras];
  const strictest = Math.max(...items.map(i => DIET_RANK[byId[i.id].diet]));
  const diet = strictest === 0 ? 'Vegan' : strictest === 1 ? 'Vegetarian' : null;
  const lowCarb = !items.some(i => byId[i.id].carb);
  return [diet, lowCarb ? 'Low-carb' : null].filter(Boolean);
}

// Scales an amount and rounds it to something you'd actually measure. Most recipes give
// amounts for one person; a batch recipe (serves: 4) gives them for the whole batch, and
// makes as many whole batches as it takes to feed everyone.
export const batchesFor = (people, serves) => (serves ? Math.ceil(people / serves) : people);
export function scale(item, people, serves = 0) {
  const ing = byId[item.id];
  const raw = item.qty * batchesFor(people, serves);
  let qty;
  if (item.unit === 'g' || item.unit === 'ml') qty = Math.max(5, Math.round(raw / (raw < 100 ? 5 : 10)) * (raw < 100 ? 5 : 10));
  else if (item.unit === 'tbsp' || item.unit === 'tsp') qty = Math.max(0.5, Math.round(raw * 2) / 2);
  else if (ing.roundUp) qty = Math.max(1, Math.ceil(raw)); // a whole chicken feeds four, so it's one up to four people
  else if (ing.whole || item.unit) qty = Math.max(1, Math.round(raw));
  else qty = Math.max(0.25, Math.round(raw * 4) / 4); // halves and quarters of a lemon or an onion
  return { ...item, qty };
}

const FRACTIONS = { 0.25: '¼', 0.5: '½', 0.75: '¾' };
const UNIT_WORDS = {
  clove: ['clove', 'cloves'], slice: ['slice', 'slices'], can: ['can', 'cans'], stalk: ['stalk', 'stalks'],
  tbsp: ['tbsp', 'tbsp'], tsp: ['tsp', 'tsp'],
};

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

// "Lemons" -> "Lemon", "Tomatoes" -> "Tomato", "Cherries" -> "Cherry", "Radishes" -> "Radish".
export function singular(name) {
  if (/ies$/.test(name)) return name.replace(/ies$/, 'y');
  if (/(oes|shes|ches)$/.test(name)) return name.replace(/es$/, '');
  if (/[^s]s$/.test(name)) return name.slice(0, -1);
  return name;
}

// The name to print next to an amount: "1 egg", "½ lemon", "2 whole chickens",
// "120 g cherry tomatoes", "2 cloves garlic".
export function nameFor(item) {
  const ing = byId[item.id];
  if (item.unit === 'g' || item.unit === 'ml') return ing.plural;
  if (item.unit) return ing.name;
  return item.qty <= 1 ? ing.name : ing.plural;
}

// ---------------------------------------------------------------- the method, fitted to you

const escapeRe = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const CHEESES = new Set(['cheddar', 'mozzarella', 'feta', 'parmesan', 'halloumi', 'goatcheese', 'cottage', 'ricotta', 'creamcheese', 'brie', 'bluecheese']);
// Two-word names that start with another ingredient's name, so "olive oil" is never read
// as olives, nor "tomato paste" as tomatoes. Olive oil and chili flakes are staples, not on the list.
const COMPOUNDS = [...new Set([...Object.values(byId).flatMap(i => [i.name, i.plural]), 'olive oil', 'sesame oil', 'coconut oil', 'chili flakes', 'chili powder']
  .map(n => n.toLowerCase()).filter(n => n.includes(' ')))];
// Words that belong with the ingredient before them: "lemon juice", "pomegranate seeds".
const JOINED = /^ (?:juice|zest|wedges?|seeds|sauce)\b/;
// Shorter words the method uses for an ingredient: "a pinch of chili", "a sprinkle of sesame".
const STEP_WORDS = { chili: ['chili'], sesame: ['sesame'] };
const termsFor = id => {
  const { name, plural } = byId[id];
  return [...new Set([name, plural, singular(name), ...(STEP_WORDS[id] ?? [])].map(t => t.toLowerCase()))].filter(t => t.length > 2);
};

// Splits each step into plain text and marked words, so the recipe can say "(optional)"
// after an extra you don't have, and name the alternative you do have:
//   'Drizzle with maple syrup.'  -> 'Drizzle with ', { text: 'maple syrup', optional: true }, '.'
//   'Pour in the milk' (you chose cream) -> 'Pour in the ', { text: 'cream', swapped: true }
export function fitSteps(match) {
  const { recipe } = match;
  const usedIds = new Set([...match.have, ...match.extras].map(i => i.id));
  const replace = new Map(); // term -> id of what you actually use
  const optional = new Set(); // terms for extras you don't have

  for (const options of recipe.needs) {
    const chosen = [...match.have, ...match.missing].find(h => options.some(o => o.id === (h.swapFor ?? h.id)));
    if (!chosen) continue;
    for (const o of options) if (o.id !== chosen.id) termsFor(o.id).forEach(t => replace.set(t, chosen.id));
    if (chosen.swapFor) termsFor(chosen.swapFor).forEach(t => replace.set(t, chosen.id));
  }
  for (const options of recipe.extras) {
    const owned = options.find(o => usedIds.has(o.id));
    for (const o of options) {
      if (owned && o.id === owned.id) continue;
      if (owned) termsFor(o.id).forEach(t => replace.set(t, owned.id));
      else if (!usedIds.has(o.id)) termsFor(o.id).forEach(t => optional.add(t));
    }
  }
  // "cheese" on its own is optional when none of the dish's cheeses is in your kitchen.
  const cheeses = [...recipe.needs, ...recipe.extras].flat().filter(o => CHEESES.has(o.id));
  if (cheeses.length && !cheeses.some(o => usedIds.has(o.id))) optional.add('cheese');
  // Never mark or rename something you do have; and know its names, to tidy "X or X".
  const self = new Map(); // term -> id, for what the dish uses (or you'd buy)
  for (const { id } of [...match.have, ...match.missing, ...match.extras]) termsFor(id).forEach(t => self.set(t, id));
  for (const id of usedIds) termsFor(id).forEach(t => { optional.delete(t); replace.delete(t); });

  const terms = [...new Set([...replace.keys(), ...optional])].sort((a, b) => b.length - a.length);
  if (!terms.length) return recipe.steps.map(s => [s]);
  const re = new RegExp(`\\b(${terms.map(escapeRe).join('|')})\\b`, 'gi');
  const resolve = t => replace.get(t) ?? self.get(t);
  const named = [...new Set([...replace.keys(), ...self.keys()])].sort((a, b) => b.length - a.length).map(escapeRe).join('|');
  const listRe = new RegExp(`\\b(?:${named})(?:,\\s*(?:${named}))*,?\\s+or\\s+(?:${named})\\b`, 'gi');

  return recipe.steps.map(raw => {
    // "the milk or yogurt" becomes "the plant milk" when plant milk stands in for both, and
    // "avocado, cream cheese or hummus" becomes "avocado" when avocado is what you have.
    const step = raw.replace(listRe, (list, at) => {
      const items = list.split(/,\s*(?:or\s+)?|\s+or\s+/);
      const ids = items.map(i => resolve(i.toLowerCase()));
      if (!ids.every(id => id && id === ids[0])) return list;
      const one = items.find(i => self.get(i.toLowerCase()) === ids[0]) ?? byId[ids[0]].plural.toLowerCase();
      return at === 0 ? one[0].toUpperCase() + one.slice(1) : one;
    });
    const lower = step.toLowerCase();
    const parts = [];
    let last = 0;
    for (const m of step.matchAll(re)) {
      if (m.index < last) continue;
      const term = m[0].toLowerCase();
      const rest = lower.slice(m.index);
      // "olive oil" isn't olives, "tomato paste" isn't tomatoes and "plant milk" isn't milk.
      const upTo = lower.slice(0, m.index + term.length);
      if (COMPOUNDS.some(c => c !== term && ((c.startsWith(`${term} `) && rest.startsWith(c)) || (c.endsWith(` ${term}`) && upTo.endsWith(c))))) continue;
      const joined = rest.slice(term.length).match(JOINED)?.[0] ?? '';
      // Rename only when the step doesn't already name what you have; otherwise mark it optional.
      const id = replace.get(term);
      const alreadyNamed = id && termsFor(id).some(t => new RegExp(`\\b${escapeRe(t)}\\b`).test(lower));
      parts.push(step.slice(last, m.index));
      if (id && !alreadyNamed) {
        // "lime juice" with a lemon is "lemon juice", not "lemons juice".
        const to = (joined ? byId[id].name : byId[id].plural).toLowerCase();
        parts.push({ text: m.index === 0 ? to[0].toUpperCase() + to.slice(1) : to, swapped: true });
        last = m.index + m[0].length;
      } else {
        // "lemon juice (optional)", not "lemon (optional) juice".
        parts.push({ text: m[0] + joined, optional: true });
        last = m.index + m[0].length + joined.length;
      }
    }
    parts.push(step.slice(last));
    return parts.filter(p => p !== '');
  });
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
