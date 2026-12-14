// Every ingredient you can stick on the fridge door: the approved list of 177.
//
// Each row: [id, name, category, diet, flags, magnet color, other names for search, plural]
//   name:  singular for things you count one by one (Tomato, Egg), plural for things that come
//          by the handful (Oats, Lentils, Grapes). plural: only for countable things, for amounts.
//   diet:  v = vegan, g = vegetarian, p = pescatarian, a = anything
//   flags: t = in the tray from the start (the rest open with "+ more" or come up in search)
//          c = a starch or sugar, left out of low-carb dishes
//          w = counted whole (an egg, a pita), never in halves
//          u = rounded up: one whole chicken feeds up to four

export const CATEGORIES = [
  { id: 'veg', label: 'Vegetables' },
  { id: 'fruit', label: 'Fruit' },
  { id: 'herbs', label: 'Fresh herbs' },
  { id: 'meat', label: 'Meat & fish' },
  { id: 'plant', label: 'Plant protein' },
  { id: 'dairy', label: 'Dairy, eggs & cheese' },
  { id: 'grains', label: 'Bread, grains & pasta' },
  { id: 'pantry', label: 'Pantry & jars' },
];

const ROWS = [
  // Vegetables
  ['onion', 'Onion', 'veg', 'v', 't', '#F6C88F', 'yellow onion, white onion', 'Onions'],
  ['garlic', 'Garlic', 'veg', 'v', 'tw', '#EFE9DD', ''],
  ['tomato', 'Tomato', 'veg', 'v', 't', '#FF8A75', '', 'Tomatoes'],
  ['cucumber', 'Cucumber', 'veg', 'v', 't', '#A8DDA0', '', 'Cucumbers'],
  ['potato', 'Potato', 'veg', 'v', 'tc', '#E8CFA6', '', 'Potatoes'],
  ['carrot', 'Carrot', 'veg', 'v', 't', '#FFB677', '', 'Carrots'],
  ['pepper', 'Bell pepper', 'veg', 'v', 't', '#B5E08C', 'capsicum, sweet pepper', 'Bell peppers'],
  ['zucchini', 'Zucchini', 'veg', 'v', 't', '#B9DB9A', 'courgette', 'Zucchinis'],
  ['lettuce', 'Lettuce', 'veg', 'v', 't', '#CDEBA8', 'romaine, iceberg', 'Lettuces'],
  ['mushroom', 'Mushroom', 'veg', 'v', 't', '#E2D3C3', 'champignons, button mushrooms', 'Mushrooms'],
  ['redonion', 'Red onion', 'veg', 'v', '', '#D9A6C8', ''],
  ['shallot', 'Shallot', 'veg', 'v', '', '#E8BFA6', '', 'Shallots'],
  ['greenonion', 'Green onion', 'veg', 'v', '', '#B6DE9C', 'scallions, spring onions', 'Green onions'],
  ['leek', 'Leek', 'veg', 'v', '', '#C9E3B0', '', 'Leeks'],
  ['cherrytomato', 'Cherry tomato', 'veg', 'v', '', '#FF9C85', '', 'Cherry tomatoes'],
  ['sweetpotato', 'Sweet potato', 'veg', 'v', 'c', '#F7A86D', 'yam', 'Sweet potatoes'],
  ['broccoli', 'Broccoli', 'veg', 'v', '', '#8CCF8F', ''],
  ['cauliflower', 'Cauliflower', 'veg', 'v', '', '#F1EEE2', '', 'Cauliflowers'],
  ['eggplant', 'Eggplant', 'veg', 'v', '', '#C7AEDC', 'aubergine', 'Eggplants'],
  ['spinach', 'Spinach', 'veg', 'v', '', '#9FD98A', 'baby spinach'],
  ['kale', 'Kale', 'veg', 'v', '', '#8FC98E', ''],
  ['cabbage', 'Cabbage', 'veg', 'v', '', '#D8EDC4', 'white cabbage'],
  ['redcabbage', 'Red cabbage', 'veg', 'v', '', '#C9A3D9', 'purple cabbage'],
  ['arugula', 'Arugula', 'veg', 'v', '', '#A6D98F', 'rocket'],
  ['celery', 'Celery', 'veg', 'v', '', '#C6E5A5', ''],
  ['corn', 'Corn', 'veg', 'v', 'c', '#FFE27A', 'sweetcorn, corn on the cob'],
  ['greenbeans', 'Green beans', 'veg', 'v', '', '#A9D88E', 'string beans'],
  ['peas', 'Peas', 'veg', 'v', 'c', '#B4E08F', 'frozen peas, garden peas'],
  ['asparagus', 'Asparagus', 'veg', 'v', '', '#A8D69B', ''],
  ['butternut', 'Butternut squash', 'veg', 'v', '', '#F8B970', '', 'Butternut squashes'],
  ['pumpkin', 'Pumpkin', 'veg', 'v', '', '#FFA95E', '', 'Pumpkins'],
  ['beetroot', 'Beetroot', 'veg', 'v', '', '#E39AB2', 'beets', 'Beetroots'],
  ['radish', 'Radish', 'veg', 'v', '', '#FFAFC0', '', 'Radishes'],
  ['chili', 'Chili pepper', 'veg', 'v', '', '#FF9C8C', 'chilli, hot pepper', 'Chili peppers'],
  ['jalapeno', 'Jalapeño', 'veg', 'v', '', '#9FD38A', 'jalapeno', 'Jalapeños'],
  ['fennel', 'Fennel', 'veg', 'v', '', '#DDEFC6', '', 'Fennel bulbs'],
  ['sprouts', 'Brussels sprouts', 'veg', 'v', '', '#A3D48E', ''],
  ['bokchoy', 'Bok choy', 'veg', 'v', '', '#BFE6A6', 'pak choi', 'Bok choy'],
  ['kohlrabi', 'Kohlrabi', 'veg', 'v', '', '#D3E9BE', '', 'Kohlrabis'],
  ['artichoke', 'Artichoke hearts', 'veg', 'v', '', '#C2D9A4', ''],
  ['okra', 'Okra', 'veg', 'v', '', '#AFD796', 'ladies fingers'],

  // Fruit
  ['lemon', 'Lemon', 'fruit', 'v', 't', '#F7E36B', '', 'Lemons'],
  ['banana', 'Banana', 'fruit', 'v', 'tc', '#FFEA8F', '', 'Bananas'],
  ['apple', 'Apple', 'fruit', 'v', 'tc', '#FFA08F', '', 'Apples'],
  ['orange', 'Orange', 'fruit', 'v', 'tc', '#FFBE6B', '', 'Oranges'],
  ['avocado', 'Avocado', 'fruit', 'v', 't', '#C6DE8C', '', 'Avocados'],
  ['strawberry', 'Strawberries', 'fruit', 'v', 't', '#FF9AA2', ''],
  ['lime', 'Lime', 'fruit', 'v', 't', '#C3E57E', '', 'Limes'],
  ['grapes', 'Grapes', 'fruit', 'v', 'tc', '#C9B3E6', ''],
  ['blueberry', 'Blueberries', 'fruit', 'v', '', '#AFC0EE', ''],
  ['raspberry', 'Raspberries', 'fruit', 'v', '', '#FFA3B8', ''],
  ['pear', 'Pear', 'fruit', 'v', 'c', '#D8E58E', '', 'Pears'],
  ['peach', 'Peach', 'fruit', 'v', 'c', '#FFC49C', 'nectarines', 'Peaches'],
  ['plum', 'Plum', 'fruit', 'v', 'c', '#C7A0D6', '', 'Plums'],
  ['mango', 'Mango', 'fruit', 'v', 'c', '#FFC85E', '', 'Mangoes'],
  ['pineapple', 'Pineapple', 'fruit', 'v', 'c', '#FFE07A', ''],
  ['watermelon', 'Watermelon', 'fruit', 'v', 'c', '#FF9F9F', ''],
  ['melon', 'Melon', 'fruit', 'v', 'c', '#FFD9A0', 'cantaloupe, honeydew'],
  ['kiwi', 'Kiwi', 'fruit', 'v', 'c', '#B8D98A', '', 'Kiwis'],
  ['pomegranate', 'Pomegranate', 'fruit', 'v', 'c', '#F08A9A', '', 'Pomegranates'],
  ['clementine', 'Clementine', 'fruit', 'v', 'c', '#FFB560', 'mandarins, tangerines', 'Clementines'],
  ['grapefruit', 'Grapefruit', 'fruit', 'v', 'c', '#FFAE9A', '', 'Grapefruits'],
  ['cherry', 'Cherries', 'fruit', 'v', 'c', '#F28C9C', ''],
  ['apricot', 'Apricot', 'fruit', 'v', 'c', '#FFC07A', '', 'Apricots'],
  ['fig', 'Fig', 'fruit', 'v', 'cw', '#C9A2C8', '', 'Figs'],
  ['dates', 'Dates', 'fruit', 'v', 'cw', '#D4A980', 'medjool dates'],

  // Fresh herbs
  ['parsley', 'Parsley', 'herbs', 'v', 't', '#A6DB95', 'flat-leaf parsley'],
  ['cilantro', 'Cilantro', 'herbs', 'v', 't', '#9ED69A', 'coriander leaves, coriander'],
  ['basil', 'Basil', 'herbs', 'v', 't', '#94D39A', ''],
  ['mint', 'Mint', 'herbs', 'v', 't', '#A2E0B4', ''],
  ['dill', 'Dill', 'herbs', 'v', 't', '#B5E09F', ''],
  ['ginger', 'Ginger', 'herbs', 'v', 't', '#F2D29B', 'fresh ginger, ginger root'],
  ['rosemary', 'Rosemary', 'herbs', 'v', '', '#A9CFA0', ''],
  ['thyme', 'Thyme', 'herbs', 'v', '', '#B3D3A4', ''],
  ['chives', 'Chives', 'herbs', 'v', '', '#A4D98E', ''],
  ['oregano', 'Oregano', 'herbs', 'v', '', '#AED69C', 'fresh oregano'],
  ['sage', 'Sage', 'herbs', 'v', '', '#BCD4B0', ''],
  ['lemongrass', 'Lemongrass', 'herbs', 'v', '', '#D2E8A4', '', 'Lemongrass'],

  // Meat & fish
  ['chicken', 'Chicken breast', 'meat', 'a', 't', '#F9CDB5', 'chicken fillet, schnitzel, chicken'],
  ['thighs', 'Chicken thigh', 'meat', 'a', 't', '#F6C2A6', 'boneless thighs', 'Chicken thighs'],
  ['beef', 'Ground beef', 'meat', 'a', 't', '#F2A9A0', 'minced beef, mince'],
  ['salmon', 'Salmon', 'meat', 'p', 't', '#FFB8A1', 'salmon fillet'],
  ['tuna', 'Canned tuna', 'meat', 'p', 't', '#C9DCEB', 'tinned tuna'],
  ['sausage', 'Sausage', 'meat', 'a', 'tw', '#E8A79A', 'merguez', 'Sausages'],
  ['wholechicken', 'Whole chicken', 'meat', 'a', 'u', '#F7D2BC', '', 'Whole chickens'],
  ['wings', 'Chicken wings', 'meat', 'a', '', '#F8C6A8', ''],
  ['groundchicken', 'Ground chicken', 'meat', 'a', '', '#F7D0BF', 'chicken mince'],
  ['turkey', 'Turkey breast', 'meat', 'a', '', '#F2CDB8', ''],
  ['groundturkey', 'Ground turkey', 'meat', 'a', '', '#F0C8B6', 'turkey mince'],
  ['steak', 'Steak', 'meat', 'a', '', '#E8968D', 'sirloin, entrecôte, entrecote, rib-eye'],
  ['stewbeef', 'Beef stew meat', 'meat', 'a', '', '#E39F95', 'chuck, goulash meat'],
  ['groundlamb', 'Ground lamb', 'meat', 'a', '', '#E9A79E', 'lamb mince'],
  ['lambchops', 'Lamb chop', 'meat', 'a', 'w', '#E59C93', '', 'Lamb chops'],
  ['porkchops', 'Pork chop', 'meat', 'a', 'w', '#F4BBAE', '', 'Pork chops'],
  ['bacon', 'Bacon', 'meat', 'a', 'w', '#F7B9B0', ''],
  ['ham', 'Ham', 'meat', 'a', '', '#FBC3C3', ''],
  ['salami', 'Salami', 'meat', 'a', '', '#EE9EA0', 'pepperoni'],
  ['hotdogs', 'Hot dog', 'meat', 'a', 'w', '#F2AE9C', 'frankfurters', 'Hot dogs'],
  ['shrimp', 'Shrimp', 'meat', 'p', '', '#FFC2B0', 'prawns'],
  ['whitefish', 'White fish', 'meat', 'p', '', '#E6EEF2', 'cod, tilapia, sea bass, hake'],
  ['smokedsalmon', 'Smoked salmon', 'meat', 'p', '', '#FFAD96', 'lox'],
  ['sardines', 'Canned sardines', 'meat', 'p', '', '#C4D3DE', ''],

  // Plant protein
  ['chickpeas', 'Chickpeas', 'plant', 'v', 'tc', '#EBD7A8', 'garbanzo beans'],
  ['lentils', 'Lentils', 'plant', 'v', 'tc', '#C9B28E', 'green lentils, brown lentils'],
  ['tofu', 'Tofu', 'plant', 'v', 't', '#F4F0E4', ''],
  ['beans', 'Black beans', 'plant', 'v', 'tc', '#C8B8D9', ''],
  ['redlentils', 'Red lentils', 'plant', 'v', 'c', '#F2B38C', ''],
  ['kidneybeans', 'Kidney beans', 'plant', 'v', 'tc', '#D9A0A0', ''],
  ['whitebeans', 'White beans', 'plant', 'v', 'c', '#EFE8D8', 'cannellini, butter beans'],
  ['edamame', 'Edamame', 'plant', 'v', '', '#B2DC92', ''],
  ['tempeh', 'Tempeh', 'plant', 'v', '', '#E0CBA0', ''],
  ['hummus', 'Hummus', 'plant', 'v', 'tc', '#EAD3A2', 'ready-made hummus'],

  // Dairy, eggs & cheese
  ['eggs', 'Egg', 'dairy', 'g', 'tw', '#FFE08A', '', 'Eggs'],
  ['milk', 'Milk', 'dairy', 'g', 't', '#E9F0F5', ''],
  ['butter', 'Butter', 'dairy', 'g', 't', '#FFF0A8', ''],
  ['yogurt', 'Yogurt', 'dairy', 'g', 't', '#F1F4F8', 'plain yogurt'],
  ['cheddar', 'Cheddar', 'dairy', 'g', 't', '#FFD66B', 'yellow cheese, hard cheese, gouda, edam, emmental, sliced cheese'],
  ['mozzarella', 'Mozzarella', 'dairy', 'g', 't', '#FBF6E6', ''],
  ['feta', 'Feta', 'dairy', 'g', 't', '#F7F3E4', 'bulgarian cheese, white cheese'],
  ['creamcheese', 'Cream cheese', 'dairy', 'g', 't', '#F5F1EA', ''],
  ['parmesan', 'Parmesan', 'dairy', 'g', 't', '#F6DE9A', 'parmigiano, grana padano'],
  ['halloumi', 'Halloumi', 'dairy', 'g', '', '#F2E6C8', ''],
  ['goatcheese', 'Goat cheese', 'dairy', 'g', '', '#F4F2EC', 'chevre, chèvre'],
  ['cottage', 'Cottage cheese', 'dairy', 'g', '', '#F3F3EE', ''],
  ['ricotta', 'Ricotta', 'dairy', 'g', '', '#F8F5EE', ''],
  ['labneh', 'Labneh', 'dairy', 'g', '', '#F2EEE4', 'labaneh'],
  ['greekyogurt', 'Greek yogurt', 'dairy', 'g', 't', '#EEF2F6', ''],
  ['sourcream', 'Sour cream', 'dairy', 'g', '', '#F3F1EA', ''],
  ['cream', 'Cream', 'dairy', 'g', '', '#F8F2E2', 'heavy cream, cooking cream, double cream'],
  ['brie', 'Brie', 'dairy', 'g', '', '#F4E9CF', 'camembert'],
  ['bluecheese', 'Blue cheese', 'dairy', 'g', '', '#D9E2EC', 'gorgonzola'],
  ['plantmilk', 'Plant milk', 'dairy', 'v', '', '#EFE6D6', 'oat milk, soy milk, almond milk'],

  // Bread, grains & pasta
  ['rice', 'Rice', 'grains', 'v', 'tc', '#F1EEE6', 'white rice, basmati, jasmine'],
  ['pasta', 'Pasta', 'grains', 'v', 'tc', '#FFD98A', 'spaghetti, penne, fusilli'],
  ['bread', 'Bread', 'grains', 'v', 'tcw', '#E9C595', 'sliced bread, sourdough'],
  ['tortillas', 'Tortilla', 'grains', 'v', 'tcw', '#F2DDB0', 'wraps', 'Tortillas'],
  ['pita', 'Pita', 'grains', 'v', 'cw', '#EFD3A0', 'pitta', 'Pitas'],
  ['oats', 'Oats', 'grains', 'v', 'tc', '#E6D6B8', 'rolled oats, porridge oats'],
  ['noodles', 'Noodles', 'grains', 'v', 'tc', '#F7DFA0', 'egg noodles, ramen'],
  ['ricenoodles', 'Rice noodles', 'grains', 'v', 'c', '#F5EEDC', 'vermicelli'],
  ['couscous', 'Couscous', 'grains', 'v', 'tc', '#F4DFA6', ''],
  ['bulgur', 'Bulgur', 'grains', 'v', 'c', '#E3C896', 'burghul'],
  ['quinoa', 'Quinoa', 'grains', 'v', 'c', '#EEDDB8', ''],
  ['brownrice', 'Brown rice', 'grains', 'v', 'c', '#DCC5A0', ''],
  ['breadcrumbs', 'Breadcrumbs', 'grains', 'v', 'tc', '#E7C78F', 'panko'],
  ['puffpastry', 'Puff pastry', 'grains', 'g', 'c', '#F6DCA8', ''],
  ['pizzadough', 'Pizza dough', 'grains', 'v', 'c', '#F3DDB2', ''],
  ['gnocchi', 'Gnocchi', 'grains', 'g', 'c', '#F0DDB0', ''],
  ['polenta', 'Polenta', 'grains', 'v', 'c', '#FFE28A', 'cornmeal'],
  ['baguette', 'Baguette', 'grains', 'v', 'tc', '#E3B97E', 'french bread', 'Baguettes'],

  // Pantry & jars
  ['cannedtomato', 'Canned tomatoes', 'pantry', 'v', 't', '#FF9B85', 'chopped tomatoes, crushed tomatoes, passata'],
  ['tomatopaste', 'Tomato paste', 'pantry', 'v', 't', '#F2846E', 'tomato puree'],
  ['soy', 'Soy sauce', 'pantry', 'v', 't', '#D8B99A', ''],
  ['tahini', 'Tahini', 'pantry', 'v', '', '#E6CFA2', ''],
  ['honey', 'Honey', 'pantry', 'g', 'tc', '#FFD15C', ''],
  ['peanut', 'Peanut butter', 'pantry', 'v', 't', '#E3B57F', ''],
  ['stock', 'Stock', 'pantry', 'v', 't', '#EBD9B4', 'broth, stock cubes, bouillon'],
  ['coconut', 'Coconut milk', 'pantry', 'v', '', '#F4F1EA', ''],
  ['curry', 'Curry paste', 'pantry', 'v', '', '#FFC46B', 'red curry, green curry'],
  ['pesto', 'Pesto', 'pantry', 'g', '', '#A9D38F', ''],
  ['mustard', 'Mustard', 'pantry', 'v', 't', '#F5D25C', 'dijon'],
  ['mayo', 'Mayonnaise', 'pantry', 'g', 't', '#FBF1C8', 'mayo'],
  ['ketchup', 'Ketchup', 'pantry', 'v', 'c', '#F27A68', ''],
  ['hotsauce', 'Hot sauce', 'pantry', 'v', '', '#F58C6A', 'sriracha, harissa'],
  ['maple', 'Maple syrup', 'pantry', 'v', 'c', '#E8B06A', ''],
  ['jam', 'Jam', 'pantry', 'v', 'c', '#F2909E', 'jelly'],
  ['olives', 'Olives', 'pantry', 'v', '', '#B9C38E', 'kalamata'],
  ['capers', 'Capers', 'pantry', 'v', '', '#AFC49A', ''],
  ['sundried', 'Sun-dried tomatoes', 'pantry', 'v', '', '#E88A6E', ''],
  ['cannedcorn', 'Canned corn', 'pantry', 'v', 'c', '#FFE27A', ''],
  ['chocolate', 'Dark chocolate', 'pantry', 'v', 'c', '#C9A08A', 'chocolate chips'],
  ['almonds', 'Almonds', 'pantry', 'v', '', '#E8C9A2', ''],
  ['walnuts', 'Walnuts', 'pantry', 'v', '', '#DCC0A0', ''],
  ['pinenuts', 'Pine nuts', 'pantry', 'v', '', '#F2E1B8', ''],
  ['sesame', 'Sesame seeds', 'pantry', 'v', '', '#F2E6C8', ''],
  ['raisins', 'Raisins', 'pantry', 'v', 'c', '#C9A0A8', 'sultanas'],
  ['silan', 'Date syrup', 'pantry', 'v', 'c', '#C99A72', 'silan, date molasses'],
];

const DIETS = { v: 'vegan', g: 'vegetarian', p: 'pescatarian', a: 'any' };

export const ingredients = ROWS.map(([id, name, cat, diet, flags, color, synonyms, plural]) => ({
  id, name, cat, color,
  plural: plural ?? name,
  diet: DIETS[diet],
  tray: flags.includes('t'),
  carb: flags.includes('c'),
  whole: flags.includes('w'),
  roundUp: flags.includes('u'),
  synonyms: synonyms ? synonyms.split(',').map(s => s.trim()) : [],
}));

export const byId = Object.fromEntries(ingredients.map(i => [i.id, i]));

// Already on the door when you open the app: what most kitchens have on most days, and
// enough on its own for a handful of dishes (eggs on toast, cheese omelette, butter &
// cheese pasta, mac and cheese, tomato & egg rice), so "Ready now" is never empty until
// you take these off. Each one is a tap to remove.
export const BASICS = ['eggs', 'bread', 'butter', 'milk', 'cheddar', 'onion', 'garlic', 'pasta', 'rice', 'cannedtomato'];

// "Try a stocked fridge": a varied kitchen for people looking around rather than cooking.
export const SAMPLE_FRIDGE = [
  ...BASICS, 'tomato', 'cucumber', 'pepper', 'spinach', 'mushroom', 'feta', 'yogurt', 'lemon',
  'chicken', 'parsley', 'avocado', 'chickpeas', 'banana', 'oats',
];

// Always assumed to be in the kitchen, so they never count as missing.
export const STAPLES = 'salt, pepper, cooking and olive oil, flour, sugar, vinegar and dried spices';
