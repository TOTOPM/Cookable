// Every ingredient the fridge picker offers.
// diet: the strictest diet it fits ('vegan' < 'vegetarian' < 'pescatarian' < 'any').
// shelf: roughly how many days it lasts once you have it. The planner cooks the
// shortest-lived things first, so nothing in the fridge goes off while you wait.

export const CATEGORIES = [
  { id: 'produce', label: 'Fruit & veg' },
  { id: 'protein', label: 'Protein' },
  { id: 'dairy', label: 'Dairy & eggs' },
  { id: 'pantry', label: 'Pantry' },
];

export const ingredients = [
  // Fruit & veg
  { id: 'tomato', name: 'Tomatoes', emoji: '🍅', cat: 'produce', diet: 'vegan', shelf: 5 },
  { id: 'onion', name: 'Onions', emoji: '🧅', cat: 'produce', diet: 'vegan', shelf: 30 },
  { id: 'garlic', name: 'Garlic', emoji: '🧄', cat: 'produce', diet: 'vegan', shelf: 30 },
  { id: 'pepper', name: 'Bell pepper', emoji: '🫑', cat: 'produce', diet: 'vegan', shelf: 6 },
  { id: 'spinach', name: 'Spinach', emoji: '🥬', cat: 'produce', diet: 'vegan', shelf: 3 },
  { id: 'broccoli', name: 'Broccoli', emoji: '🥦', cat: 'produce', diet: 'vegan', shelf: 5 },
  { id: 'carrot', name: 'Carrots', emoji: '🥕', cat: 'produce', diet: 'vegan', shelf: 20 },
  { id: 'potato', name: 'Potatoes', emoji: '🥔', cat: 'produce', diet: 'vegan', shelf: 30 },
  { id: 'sweetpotato', name: 'Sweet potato', emoji: '🍠', cat: 'produce', diet: 'vegan', shelf: 20 },
  { id: 'mushroom', name: 'Mushrooms', emoji: '🍄', cat: 'produce', diet: 'vegan', shelf: 4 },
  { id: 'zucchini', name: 'Zucchini', emoji: '🥒', cat: 'produce', diet: 'vegan', shelf: 6 },
  { id: 'corn', name: 'Corn', emoji: '🌽', cat: 'produce', diet: 'vegan', shelf: 5 },
  { id: 'avocado', name: 'Avocado', emoji: '🥑', cat: 'produce', diet: 'vegan', shelf: 3 },
  { id: 'lemon', name: 'Lemon', emoji: '🍋', cat: 'produce', diet: 'vegan', shelf: 14 },
  { id: 'chili', name: 'Chili', emoji: '🌶️', cat: 'produce', diet: 'vegan', shelf: 10 },

  // Protein
  { id: 'chicken', name: 'Chicken', emoji: '🍗', cat: 'protein', diet: 'any', shelf: 2 },
  { id: 'beef', name: 'Ground beef', emoji: '🥩', cat: 'protein', diet: 'any', shelf: 2 },
  { id: 'bacon', name: 'Bacon', emoji: '🥓', cat: 'protein', diet: 'any', shelf: 7 },
  { id: 'salmon', name: 'Salmon', emoji: '🐟', cat: 'protein', diet: 'pescatarian', shelf: 2 },
  { id: 'shrimp', name: 'Shrimp', emoji: '🦐', cat: 'protein', diet: 'pescatarian', shelf: 2 },
  { id: 'beans', name: 'Black beans', emoji: '🫘', cat: 'protein', diet: 'vegan', shelf: 365 },
  { id: 'chickpeas', name: 'Chickpeas', emoji: '🧆', cat: 'protein', diet: 'vegan', shelf: 365 },

  // Dairy & eggs
  { id: 'eggs', name: 'Eggs', emoji: '🥚', cat: 'dairy', diet: 'vegetarian', shelf: 21 },
  { id: 'milk', name: 'Milk', emoji: '🥛', cat: 'dairy', diet: 'vegetarian', shelf: 6 },
  { id: 'cheese', name: 'Cheese', emoji: '🧀', cat: 'dairy', diet: 'vegetarian', shelf: 21 },
  { id: 'butter', name: 'Butter', emoji: '🧈', cat: 'dairy', diet: 'vegetarian', shelf: 30 },
  { id: 'yogurt', name: 'Yogurt', emoji: '🥣', cat: 'dairy', diet: 'vegetarian', shelf: 10 },

  // Pantry
  { id: 'rice', name: 'Rice', emoji: '🍚', cat: 'pantry', diet: 'vegan', shelf: 365 },
  { id: 'pasta', name: 'Pasta', emoji: '🍝', cat: 'pantry', diet: 'vegan', shelf: 365 },
  { id: 'noodles', name: 'Noodles', emoji: '🍜', cat: 'pantry', diet: 'vegan', shelf: 365 },
  { id: 'bread', name: 'Bread', emoji: '🍞', cat: 'pantry', diet: 'vegan', shelf: 5 },
  { id: 'tortillas', name: 'Tortillas', emoji: '🫓', cat: 'pantry', diet: 'vegan', shelf: 14 },
  { id: 'cannedtomato', name: 'Canned tomatoes', emoji: '🥫', cat: 'pantry', diet: 'vegan', shelf: 365 },
  { id: 'coconut', name: 'Coconut milk', emoji: '🥥', cat: 'pantry', diet: 'vegan', shelf: 365 },
  { id: 'curry', name: 'Curry paste', emoji: '🍛', cat: 'pantry', diet: 'vegan', shelf: 90 },
  { id: 'soy', name: 'Soy sauce', emoji: '🫙', cat: 'pantry', diet: 'vegan', shelf: 365 },
  { id: 'peanut', name: 'Peanut butter', emoji: '🥜', cat: 'pantry', diet: 'vegan', shelf: 180 },
];

export const byId = Object.fromEntries(ingredients.map(i => [i.id, i]));

// Always assumed to be in the kitchen, so they never land on a shopping list.
export const STAPLES = 'salt, pepper, oil, flour and basic spices';

// "Try a sample fridge" fills this in, so a visitor sees a full plan in two taps.
export const SAMPLE_FRIDGE = [
  'eggs', 'spinach', 'tomato', 'onion', 'garlic', 'pepper', 'chicken', 'rice',
  'pasta', 'cheese', 'lemon', 'mushroom', 'cannedtomato', 'carrot',
];
