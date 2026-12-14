// Each ingredient line is "id amount[unit]" for ONE person, e.g. 'eggs 2', 'rice 75g', 'garlic 1clove'.
// "a | b" means either one will do (fresh or canned tomatoes).
// needs: what the dish can't do without. extras: used only if you already have them.
// meals: when it makes sense to eat it, best fit first (it ranks first there).
// cuisine: where the dish comes from, only when it clearly has one. doodle: the sketch on its note.
// Diet and low-carb are worked out from the ingredients (see match.js), so they can't drift out of sync.

import { breakfast } from './recipes/breakfast.js';
import { lunch } from './recipes/lunch.js';
import { dinner } from './recipes/dinner.js';
import { mains } from './recipes/mains.js';
import { everyday } from './recipes/everyday.js';

// Every recipe in the app, one file per kind of meal. npm run check (and every build)
// verifies that each ingredient on the list appears in at least two of them.
export const recipes = [...breakfast, ...lunch, ...dinner, ...mains, ...everyday];
