// Checks the recipe library:
// 1. every ingredient appears in at least MIN_RECIPES recipes (fails the build with --strict);
// 2. kitchens find something to cook: in simulated kitchens (see kitchens.mjs), the share
//    with an empty "Ready now" stays under the limits below (fails the build with --strict);
// 3. one portion looks like one portion: the main ingredients of a single-portion recipe
//    should weigh roughly what one person eats. Outliers are listed to look at, not failed,
//    since the weights below are estimates.
import { ingredients, CATEGORIES } from '../src/data/ingredients.js';
import { recipes } from '../src/data/recipes.js';
import { RECIPE_COUNT, usage, MIN_RECIPES } from '../src/utils/match.js';
import { simulate, printReport } from './kitchens.mjs';

const strict = process.argv.includes('--strict');
const gaps = ingredients.filter(i => (usage[i.id] ?? 0) < MIN_RECIPES);

console.log(`${RECIPE_COUNT} recipes, ${ingredients.length} ingredients, ${ingredients.length - gaps.length} covered (in ${MIN_RECIPES}+ recipes).`);
for (const cat of CATEGORIES) {
  const missing = gaps.filter(i => i.cat === cat.id);
  if (missing.length) console.log(`  ${cat.label}: ${missing.map(i => `${i.name} (${usage[i.id] ?? 0})`).join(', ')}`);
}

// Rough weight of one counted item, in grams.
const EACH = {
  eggs: 55, onion: 150, garlic: 5, tomato: 120, cucumber: 250, potato: 170, carrot: 80, pepper: 160, zucchini: 200,
  lemon: 100, lime: 60, banana: 120, apple: 180, orange: 180, pear: 180, avocado: 150, sweetpotato: 250, bread: 35,
  tortillas: 45, pita: 60, sausage: 70, hotdogs: 50, bacon: 20, lambchops: 80, porkchops: 200, kohlrabi: 300,
  beetroot: 150, fennel: 250, leek: 200, celery: 40, greenonion: 15, shallot: 30, redonion: 150, chili: 15,
  jalapeno: 20, peach: 150, plum: 70, kiwi: 75, clementine: 80, fig: 50, dates: 20, apricot: 40, radish: 15,
  cauliflower: 600, mango: 200, grapefruit: 300, pomegranate: 300, bokchoy: 150, eggplant: 300,
};
const UNIT_G = { g: 1, ml: 1, tbsp: 15, tsp: 5, clove: 5, slice: 35, can: 120, stalk: 20 };
const grams = text => {
  const [id, amount] = text.split('|')[0].trim().split(/\s+/);
  const qty = parseFloat(amount);
  const unit = amount.replace(/[\d.]/g, '');
  const weight = qty * (UNIT_G[unit] ?? EACH[id] ?? 100);
  return id === 'stock' ? weight / 2 : weight; // stock mostly cooks off or soaks in
};
const PORTION = { min: 80, max: 650 };
const odd = recipes
  .filter(r => !r.serves)
  .map(r => ({ r, g: Math.round(r.needs.map(grams).reduce((a, b) => a + b, 0)) }))
  .filter(({ g }) => g < PORTION.min || g > PORTION.max);
if (odd.length) {
  console.log(`\nPortions to look at (main ingredients outside ${PORTION.min}–${PORTION.max} g for one person):`);
  odd.forEach(({ r, g }) => console.log(`  ${g} g  ${r.name}`));
}

// Most share of kitchens allowed to see nothing ready. A kitchen that kept the basics should
// always find something. One cleared down to a few random things is harder, breakfast most
// of all (no eggs, bread or oats leaves little to eat in the morning), and those get the
// "one item away" suggestions instead.
const EMPTY_LIMIT = { kept: { breakfast: 0.05, lunch: 0.05, dinner: 0.05 }, cleared: { breakfast: 0.6, lunch: 0.25, dinner: 0.25 } };
const report = simulate();
console.log('\nKitchens with nothing in "Ready now" (simulated):');
printReport(report);
const over = Object.entries(EMPTY_LIMIT).flatMap(([kind, meals]) =>
  Object.entries(meals).filter(([meal, limit]) => report[kind][meal].empty > limit).map(([meal, limit]) =>
    `${kind} kitchens at ${meal}: ${(report[kind][meal].empty * 100).toFixed(0)}% empty (limit ${limit * 100}%)`));

if (strict && (gaps.length || over.length)) {
  if (gaps.length) console.error(`\n${gaps.length} ingredients appear in fewer than ${MIN_RECIPES} recipes.`);
  over.forEach(line => console.error(`\nToo many empty kitchens: ${line}. Run node scripts/kitchens.mjs to see what blocks them.`));
  process.exit(1);
}
