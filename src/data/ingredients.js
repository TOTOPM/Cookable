// Every ingredient you can stick on the fridge door.
// diet: the strictest diet it fits ('vegan' < 'vegetarian' < 'pescatarian' < 'any').
// carb: true for starches and sugars, which a low-carb meal leaves out.
// whole: counted in whole units (an egg, a clove), never halves.
// color: its magnet.

// tray: shown in the magnet tray straight away; the rest open with "Show more" or come up in search.
export const CATEGORIES = [
  { id: 'veg', label: 'Vegetables' },
  { id: 'fruit', label: 'Fruit' },
  { id: 'meat', label: 'Meat & fish' },
  { id: 'plant', label: 'Plant protein' },
  { id: 'dairy', label: 'Dairy & eggs' },
  { id: 'grains', label: 'Bread, grains & pasta' },
  { id: 'pantry', label: 'Pantry' },
];

export const ingredients = [
  { id: 'tomato', name: 'Tomatoes', cat: 'veg', diet: 'vegan', color: '#FF8A75', tray: true },
  { id: 'onion', name: 'Onions', cat: 'veg', diet: 'vegan', color: '#F6C88F', tray: true },
  { id: 'garlic', name: 'Garlic', cat: 'veg', diet: 'vegan', color: '#EFE9DD', whole: true, tray: true },
  { id: 'pepper', name: 'Bell pepper', cat: 'veg', diet: 'vegan', color: '#B5E08C', tray: true },
  { id: 'cucumber', name: 'Cucumber', cat: 'veg', diet: 'vegan', color: '#A8DDA0', tray: true },
  { id: 'spinach', name: 'Spinach', cat: 'veg', diet: 'vegan', color: '#9FD98A' },
  { id: 'broccoli', name: 'Broccoli', cat: 'veg', diet: 'vegan', color: '#8CCF8F' },
  { id: 'carrot', name: 'Carrots', cat: 'veg', diet: 'vegan', color: '#FFB677', tray: true },
  { id: 'potato', name: 'Potatoes', cat: 'veg', diet: 'vegan', color: '#E8CFA6', carb: true, tray: true },
  { id: 'sweetpotato', name: 'Sweet potato', cat: 'veg', diet: 'vegan', color: '#F7A86D', carb: true },
  { id: 'mushroom', name: 'Mushrooms', cat: 'veg', diet: 'vegan', color: '#E2D3C3', tray: true },
  { id: 'zucchini', name: 'Zucchini', cat: 'veg', diet: 'vegan', color: '#B9DB9A', tray: true },
  { id: 'corn', name: 'Corn', cat: 'veg', diet: 'vegan', color: '#FFE27A', carb: true },
  { id: 'avocado', name: 'Avocado', cat: 'fruit', diet: 'vegan', color: '#C6DE8C', tray: true },
  { id: 'lemon', name: 'Lemon', cat: 'fruit', diet: 'vegan', color: '#F7E36B', tray: true },
  { id: 'chili', name: 'Chili', cat: 'veg', diet: 'vegan', color: '#FF9C8C' },
  { id: 'banana', name: 'Bananas', cat: 'fruit', diet: 'vegan', color: '#FFEA8F', carb: true, tray: true },
  { id: 'berries', name: 'Berries', cat: 'fruit', diet: 'vegan', color: '#D9B4F0' },

  { id: 'chicken', name: 'Chicken', cat: 'meat', diet: 'any', color: '#F9CDB5', tray: true },
  { id: 'beef', name: 'Ground beef', cat: 'meat', diet: 'any', color: '#F2A9A0', tray: true },
  { id: 'bacon', name: 'Bacon', cat: 'meat', diet: 'any', color: '#F7B9B0', whole: true },
  { id: 'salmon', name: 'Salmon', cat: 'meat', diet: 'pescatarian', color: '#FFB8A1', tray: true },
  { id: 'shrimp', name: 'Shrimp', cat: 'meat', diet: 'pescatarian', color: '#FFC2B0' },
  { id: 'tuna', name: 'Canned tuna', cat: 'meat', diet: 'pescatarian', color: '#C9DCEB', tray: true },
  { id: 'beans', name: 'Black beans', cat: 'plant', diet: 'vegan', color: '#C8B8D9', tray: true },
  { id: 'chickpeas', name: 'Chickpeas', cat: 'plant', diet: 'vegan', color: '#EBD7A8', tray: true },

  { id: 'eggs', name: 'Eggs', cat: 'dairy', diet: 'vegetarian', color: '#FFE08A', whole: true, tray: true },
  { id: 'milk', name: 'Milk', cat: 'dairy', diet: 'vegetarian', color: '#E9F0F5', tray: true },
  { id: 'cheese', name: 'Cheese', cat: 'dairy', diet: 'vegetarian', color: '#FFD66B', tray: true },
  { id: 'butter', name: 'Butter', cat: 'dairy', diet: 'vegetarian', color: '#FFF0A8', tray: true },
  { id: 'plantmilk', name: 'Oat or soy milk', cat: 'dairy', diet: 'vegan', color: '#EFE6D6' },
  { id: 'yogurt', name: 'Yogurt', cat: 'dairy', diet: 'vegetarian', color: '#F1F4F8', tray: true },

  { id: 'rice', name: 'Rice', cat: 'grains', diet: 'vegan', color: '#F1EEE6', carb: true, tray: true },
  { id: 'pasta', name: 'Pasta', cat: 'grains', diet: 'vegan', color: '#FFD98A', carb: true, tray: true },
  { id: 'noodles', name: 'Noodles', cat: 'grains', diet: 'vegan', color: '#F7DFA0', carb: true },
  { id: 'bread', name: 'Bread', cat: 'grains', diet: 'vegan', color: '#E9C595', carb: true, whole: true, tray: true },
  { id: 'tortillas', name: 'Tortillas', cat: 'grains', diet: 'vegan', color: '#F2DDB0', carb: true, whole: true, tray: true },
  { id: 'oats', name: 'Oats', cat: 'grains', diet: 'vegan', color: '#E6D6B8', carb: true, tray: true },
  { id: 'cannedtomato', name: 'Canned tomatoes', cat: 'pantry', diet: 'vegan', color: '#FF9B85', tray: true },
  { id: 'coconut', name: 'Coconut milk', cat: 'pantry', diet: 'vegan', color: '#F4F1EA' },
  { id: 'curry', name: 'Curry paste', cat: 'pantry', diet: 'vegan', color: '#FFC46B' },
  { id: 'soy', name: 'Soy sauce', cat: 'pantry', diet: 'vegan', color: '#D8B99A', tray: true },
  { id: 'peanut', name: 'Peanut butter', cat: 'pantry', diet: 'vegan', color: '#E3B57F', tray: true },
  { id: 'honey', name: 'Honey', cat: 'pantry', diet: 'vegetarian', color: '#FFD15C', carb: true, tray: true },
];

export const byId = Object.fromEntries(ingredients.map(i => [i.id, i]));

// Already on the door when you open the app: things most kitchens have.
export const BASICS = ['onion', 'garlic', 'eggs', 'rice', 'pasta', 'cannedtomato', 'butter', 'lemon'];

// Always assumed to be in the kitchen, so they never count as missing.
export const STAPLES = 'salt, pepper, oil, flour, sugar and basic spices';
