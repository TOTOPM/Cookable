// Everyday dishes. Line format: see ../recipes.js.
//
// Three kinds, written so nobody opens the app to an empty "Ready now":
//   basics:    made from the default kitchen alone (eggs, bread, butter, milk, cheese, pasta,
//              rice, canned tomatoes, onion, garlic), so they're there until you take those off;
//   flexible:  "whatever you have" dishes with a long list of options for the main
//              ingredient. A {0} in the name is filled in with the option you have
//              ({0} for the first line of needs, {1} for the second): "Carrot soup";
//   combos:    dishes built around ingredients that show up together in real kitchens.

const MORNING = ['breakfast', 'brunch'];
const SOUP_VEG = 'carrot 2 | potato 1.5 | zucchini 1 | broccoli 200g | cauliflower 0.5 | butternut 250g | pumpkin 250g | sweetpotato 1 | peas 150g | leek 1 | mushroom 200g';
const PASTA_VEG = 'zucchini 1 | broccoli 120g | spinach 80g | pepper 1 | cherrytomato 150g | peas 80g | kale 60g | asparagus 100g | eggplant 0.5';
const STIRFRY_PROTEIN = 'chicken 150g | thighs 150g | beef 150g | tofu 150g | shrimp 120g | groundturkey 150g | groundchicken 150g';
const STIRFRY_VEG = 'pepper 1 | broccoli 120g | carrot 1 | zucchini 1 | mushroom 100g | cabbage 120g | greenbeans 100g | bokchoy 1 | spinach 80g';

export const everyday = [
  // ---------------------------------------------------------------- basics
  {
    id: 'eggs-soldiers', name: 'Soft-boiled eggs & toast soldiers', time: 10, doodle: 'eggs', meals: MORNING, cuisine: 'British',
    tagline: 'Runny yolks, buttery strips of toast for dipping',
    needs: ['eggs 2', 'bread 2slice'],
    extras: ['butter 10g', 'chives 2g'],
    steps: [
      'Lower the eggs into simmering water and cook for 6 minutes.',
      'Meanwhile, toast the bread, butter it and cut it into strips.',
      'Set the eggs in cups, slice off the tops and season with salt and pepper.',
      'Dip the soldiers into the yolks.',
    ],
  },
  {
    id: 'cheese-on-toast', name: 'Cheese on toast', time: 10, doodle: 'toast', meals: ['breakfast', 'lunch', 'brunch'], cuisine: 'British',
    tagline: 'Bubbling, golden and ready before the kettle boils',
    needs: ['bread 2slice', 'cheddar 50g | mozzarella 50g'],
    extras: ['butter 10g', 'mustard 1tsp', 'tomato 0.5', 'onion 0.25'],
    steps: [
      'Heat the grill. Toast the bread lightly on one side.',
      'Butter the untoasted side, spread with a little mustard and add thin slices of tomato and onion.',
      'Cover with the grated cheese and grill for 3–4 minutes until bubbling and golden.',
    ],
  },
  {
    id: 'buttery-cheese-pasta', name: 'Butter & cheese pasta', time: 15, doodle: 'pasta', meals: ['lunch', 'dinner'], cuisine: 'Italian',
    tagline: 'Glossy, peppery, and better than it has any right to be',
    needs: ['pasta 90g', 'butter 20g', 'parmesan 30g | cheddar 40g'],
    extras: ['garlic 1clove', 'spinach 30g', 'peas 40g', 'lemon 0.25'],
    steps: [
      'Cook the pasta in well-salted water. Save a cup of the water before draining.',
      'Melt the butter in the pan (with the sliced garlic, if using) and add the peas or spinach for a minute.',
      'Toss in the pasta, the cheese and a splash of pasta water until glossy.',
      'Finish with lots of black pepper and a squeeze of lemon.',
    ],
  },
  {
    id: 'mac-cheese', name: 'Stovetop mac and cheese', time: 20, doodle: 'pot', meals: ['dinner', 'lunch'], cuisine: 'American',
    tagline: 'Creamy, cheesy, one pan',
    needs: ['pasta 90g', 'cheddar 60g | mozzarella 60g', 'milk 150ml | plantmilk 150ml'],
    extras: ['butter 15g', 'mustard 1tsp', 'parmesan 10g', 'breadcrumbs 15g', 'broccoli 60g'],
    steps: [
      'Cook the pasta (and broccoli, if using) in salted water until just tender, then drain.',
      'In the same pan, warm the milk with the butter and mustard.',
      'Stir in the grated cheese off the heat until smooth, then fold in the pasta.',
      'Top with breadcrumbs crisped in a little butter, if you like.',
    ],
  },
  {
    id: 'tomato-egg-rice', name: 'Tomato & egg rice', time: 20, doodle: 'bowl', meals: ['dinner', 'lunch'], cuisine: 'Chinese',
    tagline: 'Soft eggs in a sweet-sour tomato sauce, over rice',
    needs: ['rice 75g', 'eggs 2', 'cannedtomato 150g | tomato 2'],
    extras: ['onion 0.25 | greenonion 1', 'garlic 1clove', 'soy 1tsp', 'ketchup 1tbsp'],
    steps: [
      'Cook the rice.',
      'Scramble the eggs softly in a little oil and set aside.',
      'Fry the onion and garlic for a minute, add the tomatoes, a pinch of sugar, the soy and ketchup, and simmer for 5 minutes.',
      'Fold the eggs back in and spoon over the rice.',
    ],
  },
  {
    id: 'cheese-omelette', name: 'Cheese omelette', time: 10, doodle: 'eggs', meals: ['lunch', 'breakfast', 'brunch', 'dinner'], cuisine: 'French',
    tagline: 'Three eggs, a handful of cheese, five minutes',
    needs: ['eggs 3', 'cheddar 30g | mozzarella 30g | feta 30g | goatcheese 30g | parmesan 20g'],
    extras: ['butter 10g', 'tomato 1 | cherrytomato 60g', 'chives 2g | parsley 2g', 'bread 1slice', 'lettuce 30g | arugula 20g'],
    steps: [
      'Beat the eggs with a pinch of salt.',
      'Melt the butter in a pan over medium heat, pour in the eggs and stir gently until barely set.',
      'Scatter over the cheese and herbs, fold in half and slide onto a plate.',
      'Serve with toast and a few tomatoes or leaves.',
    ],
  },

  {
    id: 'porridge', name: 'Porridge', time: 10, doodle: 'bowl', meals: MORNING, cuisine: 'British',
    tagline: 'Oats, a pinch of salt and whatever you like on top',
    needs: ['oats 50g'],
    extras: ['milk 250ml | plantmilk 250ml', 'banana 1 | apple 1 | pear 1 | strawberry 60g | blueberry 60g', 'honey 1tbsp | maple 1tbsp | silan 1tbsp', 'peanut 1tbsp | almonds 10g | walnuts 10g', 'butter 5g'],
    steps: [
      'Simmer the oats with 250 ml milk or water and a pinch of salt, stirring, for 5 minutes until creamy.',
      'Slice the fruit over the top.',
      'Finish with the nuts, a drizzle of honey and a small knob of butter.',
    ],
  },
  {
    id: 'fruit-peanut', name: '{0} & peanut butter', time: 5, doodle: 'toast', meals: MORNING, cuisine: 'American',
    tagline: 'Crunchy fruit, a spoon of peanut butter, done',
    needs: ['apple 1 | banana 1 | pear 1', 'peanut 2tbsp'],
    extras: ['yogurt 100g | greekyogurt 100g', 'oats 20g', 'honey 1tsp', 'chocolate 10g'],
    steps: [
      'Slice the fruit.',
      'Spread or dip with the peanut butter.',
      'Scatter with toasted oats, or serve with a bowl of yogurt and a drizzle of honey.',
    ],
  },

  // ---------------------------------------------------------------- flexible
  {
    id: 'any-veg-soup', name: '{0} soup', time: 30, doodle: 'pot', meals: ['lunch', 'dinner'],
    tagline: 'One vegetable, a pot and a blender',
    needs: [SOUP_VEG],
    extras: ['onion 0.5 | leek 0.5', 'garlic 1clove', 'stock 400ml', 'carrot 1 | potato 1', 'butter 15g', 'cream 30ml | milk 60ml', 'cheddar 25g', 'bread 1slice'],
    steps: [
      'Soften the onion and garlic in butter or oil for 5 minutes.',
      'Add the chopped vegetables, cover with stock or water by a finger and season.',
      'Simmer for 15–20 minutes until soft, then blend until smooth.',
      'Stir in a splash of cream or milk and serve with toast and grated cheese.',
    ],
  },
  {
    id: 'any-pasta', name: '{1} pasta', time: 20, doodle: 'pasta', meals: ['dinner', 'lunch'], cuisine: 'Italian',
    tagline: 'Pasta, one vegetable, garlic and cheese',
    needs: ['pasta 90g', PASTA_VEG],
    extras: ['garlic 2clove', 'parmesan 15g | cheddar 20g | feta 30g', 'butter 15g', 'chili 0.25', 'lemon 0.25', 'cream 40ml'],
    steps: [
      'Cook the pasta in well-salted water. Save a cup of the water before draining.',
      'Meanwhile, fry the vegetables in oil over high heat until golden, then add the garlic and chili for a minute.',
      'Toss in the pasta with the butter or cream and a splash of pasta water.',
      'Finish with the cheese, lemon and black pepper.',
    ],
  },
  {
    id: 'any-stirfry', name: '{0} & {1} stir-fry', time: 20, doodle: 'noodles', meals: ['dinner', 'lunch'],
    tagline: 'Whatever protein and veg you have, done in one hot pan',
    needs: [STIRFRY_PROTEIN, STIRFRY_VEG],
    extras: ['soy 2tbsp', 'garlic 1clove', 'ginger 5g', 'rice 75g | noodles 80g', 'honey 1tsp | maple 1tsp', 'chili 0.25', 'greenonion 1', 'sesame 1tsp'],
    steps: [
      'Cook the rice or noodles.',
      'Slice everything thin. Fry the protein in a very hot pan with a little oil until browned, then take it out.',
      'Stir-fry the vegetables with the garlic, ginger and chili pepper for 3–4 minutes.',
      'Return the protein with the soy sauce and honey, toss until glossy and serve over the rice or noodles.',
    ],
  },
  {
    id: 'loaded-potato', name: 'Loaded baked potato', time: 25, doodle: 'roast', meals: ['dinner', 'lunch'], cuisine: 'British',
    tagline: 'Crisp skin, fluffy middle, piled high',
    needs: ['potato 1', 'cheddar 40g | feta 40g | creamcheese 40g | sourcream 50g | yogurt 60g | greekyogurt 60g | beans 120g | tuna 1can'],
    extras: ['butter 10g', 'beans 80g', 'greenonion 1 | chives 2g', 'bacon 2', 'broccoli 60g', 'corn 40g'],
    steps: [
      'Prick the potato and microwave for 8–10 minutes, turning once, until soft.',
      'Rub with oil and salt and crisp in a hot oven or air fryer for 10 minutes.',
      'Split it open, fluff the middle with butter and pile on the toppings.',
    ],
  },
  {
    id: 'cheese-quesadilla', name: 'Cheese quesadilla', time: 10, doodle: 'taco', meals: ['lunch', 'dinner', 'brunch'], cuisine: 'Mexican',
    tagline: 'Crisp outside, stretchy inside',
    needs: ['tortillas 2', 'cheddar 50g | mozzarella 50g'],
    extras: ['beans 60g', 'pepper 0.5', 'corn 40g | cannedcorn 40g', 'spinach 20g', 'avocado 0.5', 'jalapeno 1 | chili 0.25', 'sourcream 30g | yogurt 30g'],
    steps: [
      'Scatter the cheese and any fillings over one tortilla and top with the other.',
      'Cook in a dry pan over medium heat for 2–3 minutes a side until golden and melted.',
      'Cut into wedges and serve with avocado and a spoon of sour cream.',
    ],
  },
  {
    id: 'fridge-salad', name: '{0} & {1} salad', time: 10, doodle: 'salad', meals: ['lunch', 'dinner'],
    tagline: 'Greens, something filling, a quick dressing',
    needs: ['lettuce 80g | arugula 50g | spinach 60g | cucumber 1 | tomato 2 | cherrytomato 150g', 'chicken 120g | tuna 1can | eggs 2 | feta 60g | halloumi 80g | chickpeas 120g | beans 120g | salmon 120g | avocado 1'],
    extras: ['cucumber 0.5', 'tomato 1 | cherrytomato 80g', 'redonion 0.25 | onion 0.25', 'lemon 0.5', 'mustard 1tsp', 'bread 1slice', 'olives 25g'],
    steps: [
      'Cook what needs cooking: boil the eggs for 8 minutes, or pan-fry the chicken, salmon or halloumi.',
      'Chop the vegetables and toss with the greens.',
      'Whisk olive oil, lemon juice, mustard, salt and pepper, and dress the salad.',
      'Top with the rest and serve with bread.',
    ],
  },

  // ---------------------------------------------------------------- combos
  {
    id: 'beef-potato-hash', name: '{0} & {1} hash', time: 25, doodle: 'pan', meals: ['dinner', 'lunch', 'brunch'], cuisine: 'American',
    tagline: 'Crispy potatoes and browned mince in one pan',
    needs: ['beef 120g | groundlamb 120g | groundturkey 120g', 'potato 1.5 | sweetpotato 1'],
    extras: ['onion 0.5', 'carrot 0.5', 'garlic 1clove', 'pepper 0.5', 'eggs 1', 'cheddar 20g', 'greenonion 1'],
    steps: [
      'Dice the potato small and fry in oil over medium-high heat for 10–12 minutes until crisp.',
      'Push to the side, add the mince with the onion, carrot and garlic, and brown well.',
      'Season with salt, pepper and paprika and fry everything together for a few minutes.',
      'Top with grated cheese or a fried egg.',
    ],
  },
  {
    id: 'cottage-pie', name: 'Cottage pie', time: 60, doodle: 'pie', meals: ['dinner'], cuisine: 'British', serves: 4, keeps: '3 days in the fridge',
    tagline: 'Rich mince under a buttery mash, for a slow evening',
    needs: ['beef 500g | groundlamb 500g | groundturkey 500g', 'potato 6', 'carrot 2'],
    extras: ['onion 1', 'garlic 2clove', 'tomatopaste 2tbsp', 'stock 300ml', 'peas 150g', 'butter 40g', 'milk 100ml', 'cheddar 60g'],
    steps: [
      'Boil the peeled potatoes for 15–20 minutes, then mash with the butter, milk and salt.',
      'Meanwhile, brown the mince well, then add the diced onion, carrot and garlic for 5 minutes.',
      'Stir in the tomato paste, then the stock, and simmer for 15 minutes until thick. Add the peas.',
      'Spoon into a dish, top with the mash and cheese and bake at 200°C for 20 minutes until golden.',
    ],
  },
  {
    id: 'yogurt-oats-honey', name: 'Yogurt, oats & honey', time: 5, doodle: 'jar', meals: MORNING,
    tagline: 'A creamy, crunchy bowl in two minutes',
    needs: ['greekyogurt 170g | yogurt 170g | labneh 150g', 'oats 30g'],
    extras: ['honey 1tbsp | maple 1tbsp | silan 1tbsp', 'banana 0.5 | apple 0.5 | strawberry 60g | blueberry 60g', 'almonds 10g | walnuts 10g', 'peanut 1tbsp'],
    steps: [
      'Toast the oats in a dry pan for 2–3 minutes until they smell nutty (or use them as they are).',
      'Spoon the yogurt into a bowl and top with the oats, fruit and nuts.',
      'Drizzle with honey.',
    ],
  },
  {
    id: 'honey-carrots-yogurt', name: 'Honey-roast carrots with garlic yogurt', time: 30, doodle: 'tray', meals: ['lunch', 'dinner'], cuisine: 'Middle Eastern',
    tagline: 'Sticky, sweet carrots on cool, garlicky yogurt',
    needs: ['carrot 3', 'greekyogurt 100g | yogurt 100g | labneh 100g'],
    extras: ['honey 1tbsp | maple 1tbsp | silan 1tbsp', 'garlic 1clove', 'chickpeas 80g', 'dill 3g | mint 3g | parsley 3g', 'bread 1slice | pita 1'],
    steps: [
      'Heat the oven to 220°C. Halve the carrots lengthways, toss with oil, salt and cumin (and the chickpeas, if using) and roast for 20 minutes.',
      'Drizzle with honey and roast 5 minutes more.',
      'Stir a little grated garlic and salt into the yogurt and spread it on a plate.',
      'Pile the carrots on top with the herbs, and serve with bread.',
    ],
  },
];
