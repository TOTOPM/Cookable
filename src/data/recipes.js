// Each ingredient line is "id amount[unit]" for ONE person, e.g. 'eggs 2', 'rice 75g', 'garlic 1clove'.
// "a | b" means either one will do (fresh or canned tomatoes).
// needs: what the dish can't do without. extras: used only if you already have them.
// meals: when it makes sense to eat it. doodle: the pen sketch on its note (see Doodle.jsx).
// Diet and low-carb are worked out from the ingredients (see match.js), so they can't drift out of sync.

import { breakfast } from './recipes/breakfast.js';
import { lunch } from './recipes/lunch.js';

const MAINS = ['lunch', 'dinner'];

// Lunch and dinner. Breakfast and brunch live in recipes/breakfast.js.
const mains = [
  // ---------------------------------------------------------------- lunch
  {
    id: 'tuna-salad', name: 'Lemony tuna salad', time: 10, doodle: 'salad', meals: MAINS,
    tagline: 'Fresh, crunchy, and properly filling',
    needs: ['tuna 1can', 'cucumber 0.5', 'tomato 1', 'lemon 0.5'],
    extras: ['onion 0.25', 'avocado 0.5', 'eggs 1', 'corn 50g', 'chickpeas 60g'],
    steps: [
      'Drain the tuna and flake it into a bowl.',
      'Chop the cucumber, tomato and onion.',
      'Toss with lemon juice, olive oil, salt and pepper.',
      'Top with avocado or a boiled egg.',
    ],
  },
  {
    id: 'tuna-melt', name: 'Tuna melt', time: 10, doodle: 'toast', meals: ['lunch'],
    tagline: 'Hot, cheesy and ready in ten',
    needs: ['bread 2slice', 'tuna 1can', 'cheddar 30g | mozzarella 30g'],
    extras: ['redonion 0.25 | onion 0.25', 'lemon 0.25', 'mayo 1tbsp | yogurt 1tbsp', 'tomato 0.5', 'mustard 1tsp'],
    steps: [
      'Mix the tuna with yogurt or mayo, lemon and chopped onion.',
      'Spread on the bread and top with cheese.',
      'Grill until bubbling, or fry as a closed sandwich until golden.',
    ],
  },
  {
    id: 'greek-salad', name: 'Chunky Greek-style salad', time: 10, doodle: 'salad', meals: MAINS,
    tagline: 'Big pieces, salty cheese, lots of lemon',
    needs: ['tomato 2 | cherrytomato 150g', 'cucumber 1', 'feta 50g'],
    extras: ['redonion 0.25 | onion 0.25', 'pepper 0.5', 'olives 30g', 'lemon 0.5', 'oregano 2g', 'pita 1 | bread 1slice'],
    steps: [
      'Cut the tomatoes, cucumber and pepper into big chunks.',
      'Add thinly sliced onion and crumbled cheese.',
      'Dress with lemon juice, olive oil and oregano.',
    ],
  },
  {
    id: 'grilled-cheese', name: 'Grilled cheese', time: 10, doodle: 'toast', meals: ['lunch'],
    tagline: 'Golden, melty, no notes',
    needs: ['bread 2slice', 'cheddar 50g | mozzarella 50g', 'butter 15g'],
    extras: ['tomato 0.5', 'onion 0.25', 'chili 0.25', 'spinach 15g'],
    steps: [
      'Butter the outsides of the bread.',
      'Fill with cheese and any extras.',
      'Fry over medium-low heat, pressing gently, until golden and melted.',
    ],
  },
  {
    id: 'quesadillas', name: 'Chicken quesadillas', time: 20, doodle: 'taco', meals: MAINS,
    tagline: 'Golden, melty and done in one pan',
    needs: ['tortillas 2', 'chicken 120g | thighs 120g', 'cheddar 50g | mozzarella 50g'],
    extras: ['pepper 0.5', 'onion 0.25', 'corn 40g | cannedcorn 40g', 'avocado 0.5', 'jalapeno 1 | chili 0.25', 'sourcream 30g', 'cilantro 3g'],
    steps: [
      'Season the chicken with cumin and paprika, fry until cooked and shred it.',
      'Soften the sliced pepper and onion.',
      'Fill half of each tortilla with cheese, chicken and veg, then fold.',
      'Fry until golden and the cheese melts. Cut into wedges.',
    ],
  },
  {
    id: 'burrito-bowl', name: 'Burrito bowl', time: 25, doodle: 'bowl', meals: MAINS,
    tagline: 'Everything good about a burrito, in a bowl',
    needs: ['rice 75g', 'beans 120g', 'corn 60g | tomato 1 | pepper 0.5'],
    extras: ['avocado 0.5', 'redonion 0.25 | onion 0.25', 'lime 0.5 | lemon 0.25', 'jalapeno 1 | chili 0.25', 'cheddar 20g', 'sourcream 40g | yogurt 40g', 'chicken 120g | thighs 120g', 'cilantro 3g'],
    steps: [
      'Cook the rice and stir through lemon juice.',
      'Warm the beans with cumin and garlic.',
      'Char the corn or peppers in a hot pan; dice the tomatoes.',
      'Build the bowl: rice, beans, veg, then avocado and toppings.',
    ],
  },
  {
    id: 'peanut-noodles', name: 'Peanut noodles', time: 15, doodle: 'noodles', meals: MAINS,
    tagline: 'Pantry staples, takeout energy',
    needs: ['noodles 90g', 'peanut 2tbsp', 'soy 1tbsp', 'garlic 1clove'],
    extras: ['carrot 0.5', 'chili 0.25', 'lemon 0.25', 'pepper 0.5', 'cucumber 0.5'],
    steps: [
      'Cook the noodles.',
      'Whisk peanut butter, soy sauce, grated garlic and hot water into a sauce.',
      'Toss the noodles with the sauce and shredded veg.',
      'Finish with chili and lemon.',
    ],
  },
  {
    id: 'tomato-soup', name: 'Tomato soup', time: 30, doodle: 'pot', meals: MAINS,
    tagline: 'Smooth, warming, and very cheap',
    needs: ['cannedtomato 200g | tomato 3', 'onion 0.5'],
    extras: ['garlic 1clove', 'carrot 0.5', 'cream 30ml | milk 50ml', 'butter 10g', 'basil 3g', 'bread 1slice', 'cheddar 25g'],
    steps: [
      'Soften the onion, garlic and carrot, then add the tomatoes and 200ml water.',
      'Simmer 15 minutes, then blend until smooth.',
      'Stir in a splash of milk and season well.',
      'Serve with toast or a grilled cheese.',
    ],
  },
  {
    id: 'minestrone', name: 'Minestrone', time: 35, doodle: 'pot', meals: MAINS,
    tagline: 'A big pot that gets better tomorrow',
    needs: ['cannedtomato 150g', 'onion 0.5', 'carrot 1', 'whitebeans 80g | kidneybeans 80g | chickpeas 80g'],
    extras: ['zucchini 0.5', 'celery 0.5', 'pasta 30g', 'garlic 1clove', 'spinach 30g | kale 30g', 'potato 1', 'parmesan 15g', 'basil 3g | parsley 3g'],
    steps: [
      'Soften the diced onion, carrot and garlic for 8 minutes.',
      'Add the tomatoes, beans, diced potato or zucchini and 300ml water.',
      'Simmer 15 minutes, adding small pasta for the last 8.',
      'Stir in spinach and serve with cheese.',
    ],
  },

  // ---------------------------------------------------------------- dinner
  {
    id: 'chicken-fried-rice', name: 'Chicken fried rice', time: 20, doodle: 'bowl', meals: MAINS,
    tagline: 'The best thing that ever happened to yesterday’s rice',
    needs: ['rice 75g', 'chicken 120g | thighs 120g', 'eggs 1', 'soy 1tbsp', 'greenonion 2 | onion 0.5 | garlic 1clove'],
    extras: ['carrot 0.5', 'peas 40g | corn 40g', 'pepper 0.5', 'chili 0.25', 'ginger 5g'],
    steps: [
      'Cook the rice if you don’t have leftovers, then spread it out to cool.',
      'Stir-fry bite-size chicken in a hot pan until golden. Set aside.',
      'Fry the onion, garlic and veg, push to the side and scramble the egg.',
      'Add the rice and chicken, splash in soy sauce and toss on high heat for 3 minutes.',
    ],
  },
  {
    id: 'veg-fried-rice', name: 'Veggie fried rice', time: 20, doodle: 'bowl', meals: MAINS,
    tagline: 'Clears out the veg drawer in one pan',
    needs: ['rice 75g', 'eggs 1', 'soy 1tbsp', 'carrot 0.5', 'onion 0.5 | garlic 1clove'],
    extras: ['corn 40g', 'pepper 0.5', 'broccoli 60g', 'mushroom 50g', 'chili 0.25'],
    steps: [
      'Cook the rice and let it cool a little.',
      'Fry the onion, garlic and diced veg on high heat for 4 minutes.',
      'Push it aside, scramble the egg, then add the rice.',
      'Season with soy sauce and toss until hot.',
    ],
  },
  {
    id: 'bolognese', name: 'Spaghetti bolognese', time: 45, doodle: 'pasta', meals: MAINS,
    tagline: 'A weeknight ragù with whatever veg needs using',
    needs: ['pasta 90g', 'beef 120g', 'cannedtomato 200g | tomato 3', 'onion 0.5', 'garlic 1clove'],
    extras: ['carrot 0.5', 'celery 0.5', 'mushroom 50g', 'parmesan 15g', 'tomatopaste 1tbsp', 'basil 3g'],
    steps: [
      'Soften the onion, garlic and any finely diced carrot or mushroom.',
      'Brown the beef, breaking it up as it cooks.',
      'Add the tomatoes and simmer, covered, for 25 minutes.',
      'Cook the pasta, toss it with the sauce and finish with cheese.',
    ],
  },
  {
    id: 'aglio-olio', name: 'Garlic & spinach pasta', time: 15, doodle: 'pasta', meals: MAINS,
    tagline: 'Five ingredients, fifteen minutes',
    needs: ['pasta 90g', 'garlic 2clove', 'spinach 50g'],
    extras: ['chili 0.25', 'lemon 0.25', 'parmesan 15g', 'mushroom 50g', 'parsley 5g'],
    steps: [
      'Boil the pasta in well-salted water.',
      'Gently fry thinly sliced garlic and chili in plenty of oil until just golden.',
      'Wilt in the spinach, then add the pasta and a splash of pasta water.',
      'Finish with lemon zest and cheese.',
    ],
  },
  {
    id: 'mushroom-pasta', name: 'Creamy mushroom pasta', time: 25, doodle: 'pasta', meals: MAINS,
    tagline: 'Silky without any cream in sight',
    needs: ['pasta 90g', 'mushroom 120g', 'garlic 1clove', 'butter 15g', 'cream 80ml | milk 120ml'],
    extras: ['shallot 1 | onion 0.25', 'spinach 30g', 'parmesan 15g', 'thyme 1g', 'lemon 0.25'],
    steps: [
      'Brown the mushrooms in butter on high heat; don’t stir too early.',
      'Add garlic and onion for 2 minutes, then a spoon of flour.',
      'Pour in the cream or milk slowly, stirring, until you have a smooth sauce.',
      'Toss in the pasta and spinach, and grate over the cheese.',
    ],
  },
  {
    id: 'carbonara', name: 'Bacon carbonara', time: 20, doodle: 'pasta', meals: MAINS,
    tagline: 'Silky, peppery, four ingredients',
    needs: ['pasta 90g', 'bacon 3', 'eggs 1', 'parmesan 30g'],
    extras: ['garlic 1clove', 'spinach 30g', 'mushroom 50g'],
    steps: [
      'Boil the pasta.',
      'Fry the chopped bacon until crisp.',
      'Whisk the egg with the cheese and lots of black pepper.',
      'Off the heat, toss pasta, bacon and egg mix with a splash of pasta water until creamy.',
    ],
  },
  {
    id: 'shrimp-pasta', name: 'Garlic butter shrimp pasta', time: 20, doodle: 'pasta', meals: MAINS,
    tagline: 'Restaurant-level, weeknight-easy',
    needs: ['shrimp 120g', 'pasta 90g', 'garlic 2clove', 'butter 15g'],
    extras: ['lemon 0.5', 'chili 0.25', 'spinach 30g', 'tomato 1'],
    steps: [
      'Boil the pasta.',
      'Melt butter with a little oil and fry the garlic and chili for a minute.',
      'Add the shrimp and cook 2 minutes a side.',
      'Toss in the pasta, a splash of pasta water and lots of lemon.',
    ],
  },
  {
    id: 'chickpea-curry', name: 'Chickpea coconut curry', time: 30, doodle: 'pot', meals: MAINS,
    tagline: 'A pantry curry that tastes like it took all day',
    needs: ['chickpeas 120g', 'coconut 150ml', 'curry 1tbsp', 'onion 0.5'],
    extras: ['garlic 1clove', 'spinach 40g', 'tomato 1', 'rice 75g', 'sweetpotato 0.5', 'chili 0.25'],
    steps: [
      'Soften the onion and garlic, then fry the curry paste for a minute.',
      'Add the chickpeas, coconut milk and any diced sweet potato or tomato.',
      'Simmer 15 minutes, then stir through the spinach.',
      'Serve over rice, or as it is.',
    ],
  },
  {
    id: 'thai-chicken-curry', name: 'Thai chicken curry', time: 30, doodle: 'pot', meals: MAINS,
    tagline: 'Faster than delivery, and better',
    needs: ['chicken 150g | thighs 150g', 'coconut 150ml', 'curry 1tbsp'],
    extras: ['rice 75g', 'pepper 0.5', 'zucchini 0.5', 'broccoli 60g', 'garlic 1clove', 'chili 0.25', 'lemon 0.25'],
    steps: [
      'Put the rice on, if you’re having it.',
      'Fry the curry paste for a minute, then add the sliced chicken.',
      'Pour in the coconut milk with the chopped veg and simmer 12 minutes.',
      'Taste, add a squeeze of lemon, and serve.',
    ],
  },
  {
    id: 'salmon-potatoes', name: 'Lemon salmon & potatoes', time: 35, doodle: 'tray', meals: MAINS,
    tagline: 'One tray, one lemon, very little washing up',
    needs: ['salmon 150g', 'potato 2', 'lemon 0.5'],
    extras: ['garlic 1clove', 'broccoli 80g', 'zucchini 0.5', 'butter 10g'],
    steps: [
      'Roast the halved potatoes at 220°C for 20 minutes.',
      'Add the salmon and any broccoli or zucchini to the tray.',
      'Top the salmon with lemon slices, garlic and a little butter.',
      'Roast 12 more minutes until the salmon flakes.',
    ],
  },
  {
    id: 'salmon-greens', name: 'Crispy salmon with garlicky greens', time: 20, doodle: 'pan', meals: MAINS,
    tagline: 'Crisp skin, bright greens, no carbs needed',
    needs: ['salmon 150g', 'broccoli 120g | spinach 80g | zucchini 1', 'garlic 1clove'],
    extras: ['lemon 0.5', 'butter 10g', 'chili 0.25', 'soy 1tsp'],
    steps: [
      'Pat the salmon dry, season, and fry skin-side down for 5 minutes until crisp.',
      'Flip for 2 minutes, then rest it on a plate.',
      'In the same pan, toss the greens with garlic and a splash of water until bright.',
      'Finish with lemon and serve together.',
    ],
  },
  {
    id: 'beef-tacos', name: 'Beef tacos', time: 20, doodle: 'taco', meals: MAINS,
    tagline: 'Taco night, from whatever’s in the fridge',
    needs: ['tortillas 3', 'beef 120g', 'onion 0.5', 'tomato 1 | cannedtomato 80g'],
    extras: ['cheddar 25g', 'lettuce 30g', 'avocado 0.5', 'sourcream 30g', 'jalapeno 1 | chili 0.25', 'lime 0.5 | lemon 0.25', 'cilantro 3g'],
    steps: [
      'Brown the beef with the onion, cumin and paprika.',
      'Add a little tomato and cook until saucy.',
      'Warm the tortillas in a dry pan.',
      'Fill with beef and top with cheese, avocado and a squeeze of lemon.',
    ],
  },
  {
    id: 'taco-skillet', name: 'Low-carb taco skillet', time: 20, doodle: 'pan', meals: MAINS,
    tagline: 'All the taco flavor, none of the shells',
    needs: ['beef 150g', 'pepper 0.5', 'tomato 1 | cannedtomato 100g', 'cheddar 30g'],
    extras: ['onion 0.25', 'avocado 0.5', 'chili 0.25', 'yogurt 40g', 'zucchini 0.5'],
    steps: [
      'Brown the beef with onion, cumin, paprika and chili.',
      'Add the diced pepper and tomato and cook until saucy.',
      'Scatter cheese over the top, cover for a minute to melt.',
      'Top with avocado and a spoon of yogurt.',
    ],
  },
  {
    id: 'sweetpotato-tacos', name: 'Sweet potato & bean tacos', time: 30, doodle: 'taco', meals: MAINS,
    tagline: 'Smoky, sweet and completely plant-based',
    needs: ['tortillas 3', 'sweetpotato 1', 'beans 100g'],
    extras: ['avocado 0.5', 'onion 0.25', 'lemon 0.25', 'chili 0.25', 'corn 40g'],
    steps: [
      'Dice the sweet potato and roast at 220°C with paprika for 20 minutes.',
      'Warm the beans with a pinch of cumin, lightly mashing a few.',
      'Char the tortillas in a dry pan.',
      'Pile on beans and sweet potato, then avocado and lemon.',
    ],
  },
  {
    id: 'chicken-stirfry', name: 'Chicken & broccoli stir-fry', time: 20, doodle: 'noodles', meals: MAINS,
    tagline: 'Crunchy greens, garlicky sauce, done in twenty',
    needs: ['chicken 150g | thighs 150g', 'broccoli 120g', 'soy 1tbsp', 'garlic 1clove'],
    extras: ['rice 75g', 'noodles 80g', 'carrot 0.5', 'pepper 0.5', 'chili 0.25', 'mushroom 50g'],
    steps: [
      'Get the rice or noodles going, if you’re having them.',
      'Stir-fry the chicken until golden, then add the broccoli and a splash of water.',
      'Add garlic and soy sauce and toss for a minute.',
      'Serve straight away.',
    ],
  },
  {
    id: 'veg-noodles', name: 'Mushroom & broccoli noodles', time: 15, doodle: 'noodles', meals: MAINS,
    tagline: 'A fast, savory wok of greens and noodles',
    needs: ['noodles 90g', 'mushroom 80g | broccoli 100g', 'soy 1tbsp', 'garlic 1clove'],
    extras: ['carrot 0.5', 'pepper 0.5', 'chili 0.25', 'peanut 1tbsp', 'onion 0.25'],
    steps: [
      'Cook the noodles and rinse under cold water.',
      'Stir-fry the mushrooms and broccoli on high heat until browned at the edges.',
      'Add garlic and chili for 30 seconds, then the noodles and soy sauce.',
      'Toss until glossy and serve.',
    ],
  },
  {
    id: 'beef-broccoli', name: 'Beef & broccoli', time: 20, doodle: 'bowl', meals: MAINS,
    tagline: 'Savory, garlicky and on the table fast',
    needs: ['beef 150g', 'broccoli 120g', 'soy 1tbsp', 'garlic 1clove'],
    extras: ['rice 75g', 'chili 0.25', 'carrot 0.5', 'onion 0.25'],
    steps: [
      'Cook the rice, if you’re having it.',
      'Brown the beef until crispy at the edges.',
      'Add the broccoli, garlic and a splash of water and cover for 3 minutes.',
      'Season with soy sauce and serve.',
    ],
  },
  {
    id: 'yogurt-chicken', name: 'Yogurt-marinated chicken', time: 30, doodle: 'tray', meals: MAINS,
    tagline: 'Juicy chicken with a cool, lemony sauce',
    needs: ['thighs 150g | chicken 150g', 'yogurt 100g | greekyogurt 100g', 'lemon 0.5'],
    extras: ['rice 75g', 'tomato 1', 'cucumber 0.5', 'garlic 1clove', 'chickpeas 60g'],
    steps: [
      'Marinate the chicken in half the yogurt with lemon, garlic and spices.',
      'Cook the rice, if you’re having it.',
      'Grill or pan-fry the chicken until charred in places.',
      'Serve with chopped tomato and cucumber and the rest of the yogurt.',
    ],
  },
  {
    id: 'traybake', name: 'Lemon chicken traybake', time: 45, doodle: 'tray', meals: ['dinner'],
    tagline: 'Throw it all on a tray and walk away',
    needs: ['thighs 180g | chicken 180g', 'potato 2', 'lemon 0.5'],
    extras: ['carrot 1', 'garlic 2clove', 'rosemary 2g | thyme 2g', 'zucchini 0.5', 'redonion 0.5 | onion 0.5', 'pepper 0.5'],
    steps: [
      'Chop the potatoes and veg and toss with oil, salt and herbs.',
      'Nestle the chicken on top with lemon halves and garlic.',
      'Roast at 210°C for 40 minutes.',
      'Squeeze the roasted lemon over everything.',
    ],
  },
  {
    id: 'chicken-zucchini', name: 'Garlic chicken & zucchini', time: 20, doodle: 'pan', meals: MAINS,
    tagline: 'A quick, juicy one-pan dinner',
    needs: ['chicken 150g | thighs 150g', 'zucchini 1', 'garlic 1clove'],
    extras: ['lemon 0.25', 'parmesan 15g', 'cherrytomato 80g | tomato 1', 'chili 0.25', 'butter 10g', 'basil 3g'],
    steps: [
      'Season and sear the chicken until golden and cooked through. Rest it.',
      'Fry the sliced zucchini in the same pan until browned.',
      'Add garlic and lemon, then slice the chicken back in.',
      'Finish with grated cheese.',
    ],
  },
  {
    id: 'tomato-soup-grilled', name: 'Tomato soup & grilled cheese', time: 30, doodle: 'pot', meals: ['dinner'],
    tagline: 'The coziest combination there is',
    needs: ['cannedtomato 200g | tomato 3', 'onion 0.5', 'bread 2slice', 'cheddar 40g'],
    extras: ['garlic 1clove', 'butter 15g', 'milk 50ml', 'carrot 0.5'],
    steps: [
      'Soften the onion and garlic, add the tomatoes and 200ml water, simmer 15 minutes.',
      'Blend until smooth and add a splash of milk.',
      'Butter the bread, fill with cheese and fry until golden on both sides.',
      'Dunk generously.',
    ],
  },
  {
    id: 'loaded-sweetpotato', name: 'Loaded sweet potato', time: 40, doodle: 'tray', meals: MAINS,
    tagline: 'Crispy skin, stuffed and very filling',
    needs: ['sweetpotato 1', 'beans 100g', 'cheddar 30g | feta 30g'],
    extras: ['sourcream 40g | yogurt 40g', 'corn 40g | cannedcorn 40g', 'avocado 0.5', 'chili 0.25', 'greenonion 1 | onion 0.25'],
    steps: [
      'Prick the sweet potato and bake at 200°C for 35–40 minutes.',
      'Warm the beans with cumin and a pinch of chili.',
      'Split the potato, fluff the middle and pile on the beans.',
      'Top with cheese, yogurt and avocado.',
    ],
  },
  {
    id: 'veggie-chili', name: 'Veggie chili', time: 35, doodle: 'pot', meals: MAINS,
    tagline: 'A big, smoky pot that freezes beautifully',
    needs: ['beans 150g', 'cannedtomato 200g', 'onion 0.5', 'pepper 0.5'],
    extras: ['corn 40g | cannedcorn 40g', 'kidneybeans 80g', 'chili 0.25', 'garlic 1clove', 'rice 75g', 'cheddar 20g', 'sourcream 40g | yogurt 40g', 'avocado 0.5', 'cilantro 3g'],
    steps: [
      'Soften the onion, pepper and garlic.',
      'Add cumin, paprika and chili and cook for a minute.',
      'Add the tomatoes, beans and corn and simmer 20 minutes.',
      'Serve with rice and your favorite toppings.',
    ],
  },
  {
    id: 'stuffed-peppers', name: 'Cheesy stuffed peppers', time: 40, doodle: 'tray', meals: ['dinner'],
    tagline: 'Pepper boats filled with rice, tomato and cheese',
    needs: ['pepper 1', 'rice 50g', 'mozzarella 40g | cheddar 40g', 'tomato 1 | cannedtomato 100g'],
    extras: ['beef 80g', 'onion 0.25', 'beans 60g', 'corn 40g', 'mushroom 50g'],
    steps: [
      'Halve the pepper and roast at 200°C for 10 minutes.',
      'Mix cooked rice with tomato, onion and any beans or mince.',
      'Fill the pepper and cover with cheese.',
      'Bake 20 minutes until golden and bubbling.',
    ],
  },
  {
    id: 'risotto', name: 'Mushroom risotto', time: 40, doodle: 'bowl', meals: ['dinner'],
    tagline: 'Twenty minutes of stirring, worth every one',
    needs: ['rice 80g', 'mushroom 120g', 'onion 0.5 | shallot 1', 'butter 20g', 'parmesan 30g', 'stock 400ml'],
    extras: ['garlic 1clove', 'spinach 30g', 'lemon 0.25'],
    steps: [
      'Brown the mushrooms in butter and set aside.',
      'Soften the onion and garlic, then toast the rice for a minute.',
      'Add the hot stock a ladle at a time, stirring, for about 18 minutes.',
      'Stir in the mushrooms, butter and cheese. Rest 2 minutes.',
    ],
  },
  {
    id: 'egg-curry', name: 'Spiced egg & spinach curry', time: 25, doodle: 'pot', meals: MAINS,
    tagline: 'A rich, low-carb curry from the egg box',
    needs: ['eggs 2', 'spinach 60g', 'cannedtomato 150g | tomato 2', 'onion 0.5'],
    extras: ['coconut 80ml', 'curry 1tbsp', 'garlic 1clove', 'chili 0.25', 'yogurt 40g', 'rice 75g'],
    steps: [
      'Hard-boil the eggs for 9 minutes, then peel.',
      'Soften the onion and garlic, add curry paste or spices, then the tomatoes.',
      'Simmer 10 minutes, stir in coconut milk and the spinach.',
      'Halve the eggs into the sauce and warm through.',
    ],
  },
];

export const recipes = [...breakfast, ...lunch, ...mains];
