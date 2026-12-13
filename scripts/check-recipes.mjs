// Checks the recipe library: every line parses, and every ingredient appears in at least
// MIN_RECIPES recipes. Prints a coverage report; with --strict, fails on any gap.
import { ingredients, CATEGORIES } from '../src/data/ingredients.js';
import { RECIPE_COUNT, usage, MIN_RECIPES } from '../src/utils/match.js';

const strict = process.argv.includes('--strict');
const gaps = ingredients.filter(i => (usage[i.id] ?? 0) < MIN_RECIPES);

console.log(`${RECIPE_COUNT} recipes, ${ingredients.length} ingredients, ${ingredients.length - gaps.length} covered (in ${MIN_RECIPES}+ recipes).`);
for (const cat of CATEGORIES) {
  const missing = gaps.filter(i => i.cat === cat.id);
  if (missing.length) console.log(`  ${cat.label}: ${missing.map(i => `${i.name} (${usage[i.id] ?? 0})`).join(', ')}`);
}
if (strict && gaps.length) {
  console.error(`\n${gaps.length} ingredients appear in fewer than ${MIN_RECIPES} recipes.`);
  process.exit(1);
}
