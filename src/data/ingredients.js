// Every ingredient you can stick on the fridge door.
// diet: the strictest diet it fits ('vegan' < 'vegetarian' < 'pescatarian' < 'any').
// carb: true for starches and sugars, which a low-carb meal leaves out.
// whole: counted in whole units (an egg, a clove), never halves.
// color: its magnet.

export const CATEGORIES = [
  { id: 'produce', label: 'Fruit & veg' },
  { id: 'protein', label: 'Protein' },
  { id: 'dairy', label: 'Dairy & eggs' },
  { id: 'pantry', label: 'Pantry' },
];

export const ingredients = [
  // Fruit & veg
  { id: 'tomato', name: 'Tomatoes', cat: 'produce', diet: 'vegan', color: '#FF8A75' },
  { id: 'onion', name: 'Onions', cat: 'produce', diet: 'vegan', color: '#F6C88F' },
  { id: 'garlic', name: 'Garlic', cat: 'produce', diet: 'vegan', color: '#EFE9DD', whole: true },
  { id: 'pepper', name: 'Bell pepper', cat: 'produce', diet: 'vegan', color: '#B5E08C' },
  { id: 'cucumber', name: 'Cucumber', cat: 'produce', diet: 'vegan', color: '#A8DDA0' },
  { id: 'spinach', name: 'Spinach', cat: 'produce', diet: 'vegan', color: '#9FD98A' },
  { id: 'broccoli', name: 'Broccoli', cat: 'produce', diet: 'vegan', color: '#8CCF8F' },
  { id: 'carrot', name: 'Carrots', cat: 'produce', diet: 'vegan', color: '#FFB677' },
  { id: 'potato', name: 'Potatoes', cat: 'produce', diet: 'vegan', color: '#E8CFA6', carb: true },
  { id: 'sweetpotato', name: 'Sweet potato', cat: 'produce', diet: 'vegan', color: '#F7A86D', carb: true },
  { id: 'mushroom', name: 'Mushrooms', cat: 'produce', diet: 'vegan', color: '#E2D3C3' },
  { id: 'zucchini', name: 'Zucchini', cat: 'produce', diet: 'vegan', color: '#B9DB9A' },
  { id: 'corn', name: 'Corn', cat: 'produce', diet: 'vegan', color: '#FFE27A', carb: true },
  { id: 'avocado', name: 'Avocado', cat: 'produce', diet: 'vegan', color: '#C6DE8C' },
  { id: 'lemon', name: 'Lemon', cat: 'produce', diet: 'vegan', color: '#F7E36B' },
  { id: 'chili', name: 'Chili', cat: 'produce', diet: 'vegan', color: '#FF9C8C' },
  { id: 'banana', name: 'Bananas', cat: 'produce', diet: 'vegan', color: '#FFEA8F', carb: true },
  { id: 'berries', name: 'Berries', cat: 'produce', diet: 'vegan', color: '#D9B4F0' },

  // Protein
  { id: 'chicken', name: 'Chicken', cat: 'protein', diet: 'any', color: '#F9CDB5' },
  { id: 'beef', name: 'Ground beef', cat: 'protein', diet: 'any', color: '#F2A9A0' },
  { id: 'bacon', name: 'Bacon', cat: 'protein', diet: 'any', color: '#F7B9B0', whole: true },
  { id: 'salmon', name: 'Salmon', cat: 'protein', diet: 'pescatarian', color: '#FFB8A1' },
  { id: 'shrimp', name: 'Shrimp', cat: 'protein', diet: 'pescatarian', color: '#FFC2B0' },
  { id: 'tuna', name: 'Canned tuna', cat: 'protein', diet: 'pescatarian', color: '#C9DCEB' },
  { id: 'beans', name: 'Black beans', cat: 'protein', diet: 'vegan', color: '#C8B8D9' },
  { id: 'chickpeas', name: 'Chickpeas', cat: 'protein', diet: 'vegan', color: '#EBD7A8' },

  // Dairy & eggs
  { id: 'eggs', name: 'Eggs', cat: 'dairy', diet: 'vegetarian', color: '#FFE08A', whole: true },
  { id: 'milk', name: 'Milk', cat: 'dairy', diet: 'vegetarian', color: '#E9F0F5' },
  { id: 'cheese', name: 'Cheese', cat: 'dairy', diet: 'vegetarian', color: '#FFD66B' },
  { id: 'butter', name: 'Butter', cat: 'dairy', diet: 'vegetarian', color: '#FFF0A8' },
  { id: 'plantmilk', name: 'Oat or soy milk', cat: 'dairy', diet: 'vegan', color: '#EFE6D6' },
  { id: 'yogurt', name: 'Yogurt', cat: 'dairy', diet: 'vegetarian', color: '#F1F4F8' },

  // Pantry
  { id: 'rice', name: 'Rice', cat: 'pantry', diet: 'vegan', color: '#F1EEE6', carb: true },
  { id: 'pasta', name: 'Pasta', cat: 'pantry', diet: 'vegan', color: '#FFD98A', carb: true },
  { id: 'noodles', name: 'Noodles', cat: 'pantry', diet: 'vegan', color: '#F7DFA0', carb: true },
  { id: 'bread', name: 'Bread', cat: 'pantry', diet: 'vegan', color: '#E9C595', carb: true, whole: true },
  { id: 'tortillas', name: 'Tortillas', cat: 'pantry', diet: 'vegan', color: '#F2DDB0', carb: true, whole: true },
  { id: 'oats', name: 'Oats', cat: 'pantry', diet: 'vegan', color: '#E6D6B8', carb: true },
  { id: 'cannedtomato', name: 'Canned tomatoes', cat: 'pantry', diet: 'vegan', color: '#FF9B85' },
  { id: 'coconut', name: 'Coconut milk', cat: 'pantry', diet: 'vegan', color: '#F4F1EA' },
  { id: 'curry', name: 'Curry paste', cat: 'pantry', diet: 'vegan', color: '#FFC46B' },
  { id: 'soy', name: 'Soy sauce', cat: 'pantry', diet: 'vegan', color: '#D8B99A' },
  { id: 'peanut', name: 'Peanut butter', cat: 'pantry', diet: 'vegan', color: '#E3B57F' },
  { id: 'honey', name: 'Honey', cat: 'pantry', diet: 'vegetarian', color: '#FFD15C', carb: true },
];

export const byId = Object.fromEntries(ingredients.map(i => [i.id, i]));

// Already on the door when you open the app: things most kitchens have.
export const BASICS = ['onion', 'garlic', 'eggs', 'rice', 'pasta', 'cannedtomato', 'butter', 'lemon'];

// Always assumed to be in the kitchen, so they never count as missing.
export const STAPLES = 'salt, pepper, oil, flour, sugar and basic spices';
