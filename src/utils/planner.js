import { recipes } from '../data/recipes.js';
import { byId } from '../data/ingredients.js';

// Diets nest: whatever is vegan is also vegetarian, and so on.
const DIET_RANK = { vegan: 0, vegetarian: 1, pescatarian: 2, any: 3 };
const fitsDiet = (ingId, diet) => DIET_RANK[byId[ingId].diet] <= DIET_RANK[diet];

// How hard a missing ingredient counts against a recipe, by shopping appetite.
const MISSING_PENALTY = { none: 40, few: 9, happy: 3 };
const TIME_LIMIT = { quick: 20, normal: 35, slow: Infinity };

export const DAY_NAMES = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

// Works out, for one recipe and one fridge, what you have, what you'd buy and
// which optional extras you can throw in. A swap group ("tomato or canned tomato")
// is satisfied by whichever option is in the fridge, else the first that fits the diet.
export function analyze(recipe, fridge, diet = 'any') {
  const have = [];
  const missing = [];
  for (const need of recipe.needs) {
    const options = (Array.isArray(need) ? need : [need]).filter(id => fitsDiet(id, diet));
    if (!options.length) return null; // a required ingredient this diet can't have
    const owned = options.find(id => fridge.has(id));
    if (owned) have.push(owned);
    else missing.push(options[0]);
  }
  const extras = recipe.extras.filter(id => fridge.has(id) && fitsDiet(id, diet));
  return { recipe, have, missing, extras, uses: [...have, ...extras] };
}

// Shorter-lived ingredients are worth more: using up spinach beats using up rice.
function urgency(id) {
  const shelf = byId[id].shelf;
  return shelf <= 3 ? 3 : shelf <= 7 ? 2 : shelf <= 30 ? 1 : 0.4;
}

const STARCHES = ['rice', 'pasta', 'noodles', 'tortillas', 'bread', 'potato', 'sweetpotato'];
function starch(match) {
  return [...match.have, ...match.missing].find(id => STARCHES.includes(id)) ?? null;
}

function mainProtein(match) {
  return match.uses.find(id => byId[id].cat === 'protein') ?? match.recipe.id;
}

// Picks one dinner per night, greedily: each night takes the recipe that uses the most
// still-unused (and soonest-to-spoil) fridge items, with the fewest new things to buy,
// without repeating last night's protein. Items bought earlier in the week count as owned.
export function buildPlan(fridgeIds, prefs, locked = {}) {
  const fridge = new Set(fridgeIds);
  const diet = prefs.diet ?? 'any';
  const nights = prefs.nights ?? 5;
  const timeLimit = TIME_LIMIT[prefs.time] ?? Infinity;
  const penalty = MISSING_PENALTY[prefs.shopping] ?? 9;

  const pool = recipes
    .filter(r => r.time <= timeLimit)
    .map(r => analyze(r, fridge, diet))
    .filter(Boolean);

  const days = [];
  const used = new Set();
  const bought = new Set();

  for (let night = 0; night < nights; night++) {
    // Already planned, or locked to a different night.
    const taken = new Set([
      ...days.map(d => d.recipe.id),
      ...Object.entries(locked).filter(([n]) => Number(n) !== night).map(([, id]) => id),
    ]);
    const lastProtein = days.length ? mainProtein(days[days.length - 1]) : null;
    const starchesSoFar = days.map(starch);

    const ranked = pool
      .filter(m => !taken.has(m.recipe.id))
      .map(m => ({ m, score: scoreMatch(m, { used, bought, penalty, lastProtein, starchesSoFar, night }) }))
      .sort((a, b) => b.score - a.score);
    if (!ranked.length) break;

    const lockedId = locked[night];
    const pick = (lockedId && ranked.find(r => r.m.recipe.id === lockedId)) || ranked[0];
    days.push({ ...pick.m, day: DAY_NAMES[night], alternatives: ranked.filter(r => r !== pick).slice(0, 6).map(r => r.m.recipe.id) });
    pick.m.uses.forEach(id => used.add(id));
    pick.m.missing.forEach(id => bought.add(id));
  }

  return summarize(days, fridge);
}

function scoreMatch(m, { used, bought, penalty, lastProtein, starchesSoFar, night }) {
  let score = 0;
  for (const id of m.uses) {
    const fresh = !used.has(id);
    // Early nights get an extra push to use what spoils first.
    score += fresh ? 4 + urgency(id) * (night < 3 ? 3 : 1.5) : 1;
  }
  for (const id of m.missing) score -= bought.has(id) ? penalty * 0.25 : penalty;
  // Variety: don't serve the same protein two nights running, or rice every night.
  if (lastProtein && mainProtein(m) === lastProtein) score -= 6;
  const base = starch(m);
  if (base) {
    if (base === starchesSoFar[starchesSoFar.length - 1]) score -= 6;
    score -= starchesSoFar.filter(s => s === base).length * 4;
  }
  score += Math.min(m.have.length / m.recipe.needs.length, 1) * 6; // completeness
  return score;
}

function summarize(days, fridge) {
  const used = new Set(days.flatMap(d => d.uses));
  const shopping = [...new Set(days.flatMap(d => d.missing))]
    .map(id => ({ ...byId[id], forRecipes: days.filter(d => d.missing.includes(id)).map(d => d.recipe.name) }));
  const usedPct = fridge.size ? Math.round((used.size / fridge.size) * 100) : 0;
  const avgTime = days.length ? Math.round(days.reduce((s, d) => s + d.recipe.time, 0) / days.length) : 0;
  const rescued = [...used].filter(id => fridge.has(id) && byId[id].shelf <= 7).map(id => byId[id]);
  const unused = [...fridge].filter(id => !used.has(id)).map(id => byId[id]);
  return { days, shopping, stats: { usedPct, avgTime, rescued, unused, fridgeSize: fridge.size } };
}

// Swaps one night for its next-best alternative, keeping the rest of the week as is.
export function swapNight(fridgeIds, prefs, plan, index) {
  const current = plan.days[index];
  const otherIds = new Set(plan.days.filter((_, i) => i !== index).map(d => d.recipe.id));
  const nextId = current.alternatives.find(id => !otherIds.has(id));
  if (!nextId) return plan;
  const locked = Object.fromEntries(plan.days.map((d, i) => [i, i === index ? nextId : d.recipe.id]));
  const next = buildPlan(fridgeIds, prefs, locked);
  // Cycle: the swapped-out recipe goes to the back of this night's alternatives.
  next.days[index].alternatives = [...current.alternatives.filter(id => id !== nextId), current.recipe.id];
  return next;
}
