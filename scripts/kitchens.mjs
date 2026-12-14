// Simulates thousands of kitchens and asks the app what each one can cook, so a recipe
// library that leaves people with an empty "Ready now" tab shows up as a number, not as a
// friend's screenshot. Two kinds of kitchen:
//   kept:    the default basics, a few of them taken off, plus 3–8 things from the tray;
//   cleared: the basics cleared, then 6–10 things picked from the tray (what people do when
//            they start from what's actually in front of them).
// Run on its own for the full report: node scripts/kitchens.mjs
import { ingredients, BASICS } from '../src/data/ingredients.js';
import { findDishes } from '../src/utils/match.js';

const MEALS = ['breakfast', 'lunch', 'dinner'];
const tray = ingredients.filter(i => i.tray).map(i => i.id);
const extra = tray.filter(id => !BASICS.includes(id));

export function simulate({ runs = 1500, seed = 7 } = {}) {
  let s = seed;
  const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const take = (list, n) => {
    const a = [...list];
    return Array.from({ length: Math.min(n, a.length) }, () => a.splice(Math.floor(rnd() * a.length), 1)[0]);
  };
  const between = (lo, hi) => lo + Math.floor(rnd() * (hi - lo + 1));
  const KINDS = {
    kept: () => [...take(BASICS, BASICS.length - between(0, 3)), ...take(extra, between(3, 8))],
    cleared: () => take(tray, between(6, 10)),
  };

  const report = {};
  for (const [kind, make] of Object.entries(KINDS)) {
    report[kind] = {};
    for (const meal of MEALS) {
      let empty = 0, total = 0;
      const blockers = {};
      for (let i = 0; i < runs; i++) {
        const { ready, shop } = findDishes(make(), { meal, diet: 'any', lowCarb: false, time: 30 });
        total += ready.length;
        if (ready.length) continue;
        empty++;
        for (const m of shop) if (m.missing.length === 1) blockers[m.missing[0].id] = (blockers[m.missing[0].id] ?? 0) + 1;
      }
      report[kind][meal] = {
        empty: empty / runs,
        average: total / runs,
        blockers: Object.entries(blockers).sort((a, b) => b[1] - a[1]).slice(0, 8),
      };
    }
  }
  return report;
}

export function printReport(report, { blockers = false } = {}) {
  for (const [kind, meals] of Object.entries(report)) {
    const row = MEALS.map(meal => `${meal} ${(meals[meal].empty * 100).toFixed(0)}% empty, ${meals[meal].average.toFixed(1)} ready`);
    console.log(`  ${kind.padEnd(8)} ${row.join('  ·  ')}`);
    if (blockers) {
      for (const meal of MEALS) {
        const list = meals[meal].blockers.map(([id, n]) => `${id} ${n}`).join(', ');
        if (list) console.log(`             ${meal} blocked most by: ${list}`);
      }
    }
  }
}

if (import.meta.url === `file://${process.argv[1]}`) {
  console.log('Kitchens with nothing in "Ready now" (any diet, 30 minutes):');
  printReport(simulate(), { blockers: true });
}
