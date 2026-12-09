# Cookable: cook what you've got

An AI meal planner built around what's already in your fridge. Tap your ingredients, answer four quick questions, and Cookable plans a week of dinners that:

- **uses what spoils first**: spinach and chicken go on Monday, rice and beans can wait;
- **keeps the shopping list short**: things bought earlier in the week count as owned later;
- **stays varied**: no same protein two nights running, and not rice every night;
- **can be swapped night by night** without reshuffling the rest of the week.

A [BizLabs](https://github.com/TOTOPM/BizLabs-2.0) build: our own product, run through the same scope → build → test process we use for clients.

## How the planner works

`src/utils/planner.js` is a small, deterministic scoring engine, so there are no API keys or waiting:

1. Every recipe is checked against the fridge and the chosen diet. The diet is derived from each ingredient, so a vegan plan simply drops the cheese from an optional topping. Ingredients that can stand in for each other (fresh or canned tomatoes) count as one.
2. Each night, recipes are scored by how many *still-unused* fridge items they use (weighted by shelf life), minus a penalty per missing item that depends on how the user feels about shopping, minus a variety penalty.
3. The best one is picked, its ingredients are marked as used, and the next night is scored again.

## Stack

React 19 + Vite, CSS Modules, no backend. The data lives in `src/data/` (37 ingredients, 34 recipes).

```bash
npm install
npm run dev
```

Deploys to Vercel as-is (`vercel.json` has the SPA rewrite).
