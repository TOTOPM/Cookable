# Cookable: what can I make right now?

Stick what's in your kitchen on a fridge door, say what you're cooking and how long you've got, and Cookable tells you what you can make:

- **Your kitchen is a fridge door.** Ingredients are magnets. The basics most homes have are already stuck on; tap the tray to add the rest.
- **One quick setup.** Meal (picked from the clock), restrictions (vegetarian, vegan, low-carb) and time.
- **Two kinds of results.** *Ready now*: everything is on the door. *Quick shop*: one to three things to buy, named on the note.
- **Recipes sized for you.** One person by default, up to six, with amounts rounded to what you'd actually measure (a whole egg, never a quarter). The app remembers your last choice.

## How matching works

`src/utils/match.js` is a small, deterministic engine, so there are no API keys and no waiting:

1. Each recipe line reads like `'rice 75g'` or `'tomato 2 | cannedtomato 200g'` (either will do), per person.
2. Diet and low-carb are worked out from the ingredients themselves, so a vegan or low-carb search simply drops the cheese or the toast from the optional extras.
3. Dishes are split into *ready now* and *quick shop* (at most three missing), and sorted by how much of your kitchen they use.

## Stack

React 19 + Vite, CSS Modules, no backend. Data lives in `src/data/`: the ingredient list (177, with search synonyms) and 185 recipes, one file per kind of meal plus everyday dishes that work from the basics or from whatever you have ("Carrot soup", "Chicken & bell pepper stir-fry"). Every ingredient appears in at least two recipes, and thousands of simulated kitchens must find something to cook (`node scripts/kitchens.mjs` shows what blocks them). `npm run check` reports both, and every build runs it strictly, so the library can't drift into empty results.

```bash
npm install
npm run dev
```

Deploys to Vercel as-is (`vercel.json` has the SPA rewrite).
