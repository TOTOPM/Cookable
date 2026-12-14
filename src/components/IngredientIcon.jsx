import { memo } from 'react';
// Pen-drawn icons for every ingredient, in the same hand as the dish sketches.
// Each sits on a circle of the ingredient's own magnet color: the shape tells basil from
// mint, the color tells a tomato from an apple.

const ICONS = {
  // Vegetables
  onion: '<path d="M12 4c-1 3-6 5-6 10a6 6 0 0 0 12 0c0-5-5-7-6-10z"/><path d="M12 8c-1.5 2-2 4.5-2 7M12 8c1.5 2 2 4.5 2 7M10 20l-1 1.5M14 20l1 1.5"/>',
  garlic: '<path d="M12 4c0 3-6 5-6 10 0 4 3 6 6 6s6-2 6-6c0-5-6-7-6-10z"/><path d="M12 9v10M9.5 11c-1 3-.5 6 .5 8M14.5 11c1 3 .5 6-.5 8"/>',
  tomato: '<circle cx="12" cy="14" r="7"/><path d="M9 7l3 2 3-2M12 9V5"/>',
  cucumber: '<path d="M5 18C3 16 13 5 18 5c2 2-8 13-13 13z"/><path d="M9 14h.01M12 11h.01M15 8h.01"/>',
  potato: '<path d="M5 13c0-5 4-8 8-8s6 3 6 7-3 7-8 7-6-2-6-6z"/><path d="M10 10h.01M14 13h.01M11 16h.01"/>',
  carrot: '<path d="M5 19l2-6 6-6 3 3-6 6z"/><path d="M15 8l2-4M16 9l4-1M15 7l1-3"/>',
  pepper: '<path d="M8 8c-3 1-4 6-3 9 1 2 4 2 7 1 3 1 6 1 7-1 1-3 0-8-3-9-2-1-5-1-8 0z"/><path d="M12 8V4l2-1"/>',
  zucchini: '<path d="M3 17c5-7 11-10 18-11-1 4-8 11-16 13z"/><path d="M19 6l2-2"/>',
  lettuce: '<path d="M5 14c0-5 3-8 7-8s7 3 7 8c-2 3-5 4-7 4s-5-1-7-4z"/><path d="M12 8v10M12 12l-3-2M12 14l3-2"/>',
  mushroom: '<path d="M4 12c0-4 4-7 8-7s8 3 8 7z"/><path d="M9 12v6h6v-6"/>',

  // Fruit
  lemon: '<path d="M5 14c-1-5 4-10 9-9 3-1 5 1 5 3 1 5-4 10-9 9-3 1-5-1-5-3z"/><path d="M17 5.5l2-2"/>',
  banana: '<path d="M5 7c1 7 8 11 15 9-3 4-12 4-15-4"/><path d="M5 7l-1-2"/>',
  apple: '<path d="M12 8c-4-2-8 1-7 6 1 4 4 6 7 5 3 1 6-1 7-5 1-5-3-8-7-6z"/><path d="M12 8c0-2 1-3 3-4"/>',
  orange: '<circle cx="12" cy="13" r="7"/><path d="M12 6c1-2 3-2 4-1"/><path d="M10 11h.01M14 14h.01M11 16h.01"/>',
  avocado: '<path d="M12 3c-3 0-4 5-6 9-2 5 1 9 6 9s8-4 6-9c-2-4-3-9-6-9z"/><circle cx="12" cy="15" r="3"/>',
  strawberry: '<path d="M12 20c-4-3-7-7-6-10 1-2 4-2 6-1 2-1 5-1 6 1 1 3-2 7-6 10z"/><path d="M9 6l3 2 3-2"/><path d="M10 12h.01M14 12h.01M12 15h.01"/>',
  lime: '<circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="4.5"/><path d="M12 7.5v9M7.5 12h9"/>',
  grapes: '<circle cx="9" cy="10" r="2.3"/><circle cx="14" cy="10" r="2.3"/><circle cx="11.5" cy="14" r="2.3"/><circle cx="16" cy="14" r="2.3"/><circle cx="13.5" cy="18" r="2.3"/><path d="M12 8V4l3-1"/>',

  // Herbs
  parsley: '<path d="M12 21V11"/><path d="M12 11c-3 0-5-2-5-5 3 0 5 2 5 5zM12 11c3 0 5-2 5-5-3 0-5 2-5 5zM12 8c-1-2 0-4 0-5 1 1 1 3 0 5z"/>',
  cilantro: '<path d="M12 21V12M12 12l-5-3M12 12l5-3"/><circle cx="6" cy="8" r="2.2"/><circle cx="18" cy="8" r="2.2"/><circle cx="12" cy="6" r="2.2"/>',
  basil: '<path d="M12 21v-6"/><path d="M12 15c-5 0-7-4-6-9 5 0 7 4 6 9zM12 15c5 0 7-4 6-9-5 0-7 4-6 9z"/>',
  mint: '<path d="M12 21V5"/><path d="M12 9c-3-1-5-3-5-5 3 0 5 2 5 5zM12 9c3-1 5-3 5-5-3 0-5 2-5 5zM12 15c-4-1-6-3-6-6 4 0 6 3 6 6zM12 15c4-1 6-3 6-6-4 0-6 3-6 6z"/>',
  dill: '<path d="M12 21V8M12 8L8 4M12 8l4-4M12 12l-5-2M12 12l5-2M12 16l-4-1M12 16l4-1"/><path d="M7 3l1 1M17 3l-1 1M6 9.5l1 .5M18 9.5l-1 .5"/>',
  ginger: '<path d="M4 15c1-3 4-3 5-5 2-2 4-2 5 0 2-1 4 0 5 2 1 3-1 5-4 5H8c-3 0-5-1-4-2z"/><path d="M9 9.5V7M15 10l1-3"/>',

  // Meat & fish
  chicken: '<path d="M5 15c0-5 4-9 9-9 3 0 5 2 5 5 0 5-6 8-10 8-2 0-4-1-4-4z"/><path d="M9 13c2-2 5-3 7-3"/>',
  thighs: '<path d="M14 4c3 0 6 3 6 6 0 4-4 6-7 5l-4 4"/><path d="M14 4c-3 0-5 4-3 7l-4 4"/><path d="M5 17l-1.5.5.5 1.5 1.5-.5M7 19l-.5 1.5 1.5.5.5-1.5"/>',
  beef: '<path d="M4 17c0-4 3-7 8-7s8 3 8 7z"/><path d="M8 14c1-1 2 1 3 0M13 13c1-1 2 1 3 0M10 16.5c1-1 2 1 3 0"/>',
  salmon: '<path d="M4 14l3-6h10l3 6-3 4H7z"/><path d="M7 11c3 1 7 1 10 0M8 15c3 1 6 1 8 0"/>',
  tuna: '<ellipse cx="12" cy="8" rx="7" ry="2.5"/><path d="M5 8v8c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5V8"/><path d="M9 13.5c2-1.5 4-1.5 6 0-2 1.5-4 1.5-6 0zM15 13.5l1.5-1v2z"/>',
  sausage: '<path d="M5 15c0-3 3-4 6-6s5-4 8-3c1 2-1 5-4 7s-5 4-8 4c-1 0-2-1-2-2z"/><path d="M4 17l-1 1M20 6l1-1"/>',

  // Plant protein
  chickpeas: '<circle cx="8" cy="15" r="3"/><circle cx="15.5" cy="15" r="3"/><circle cx="12" cy="9" r="3"/><path d="M11 9.5l1-.5M7 15.5l1-.5M14.5 15.5l1-.5"/>',
  lentils: '<ellipse cx="8" cy="10" rx="2.3" ry="1.5"/><ellipse cx="14" cy="9" rx="2.3" ry="1.5"/><ellipse cx="10" cy="14" rx="2.3" ry="1.5"/><ellipse cx="16" cy="14" rx="2.3" ry="1.5"/><ellipse cx="12" cy="18" rx="2.3" ry="1.5"/>',
  tofu: '<rect x="5" y="8" width="14" height="10" rx="2"/><path d="M5 11h14"/><path d="M9 14.5h.01M12 15h.01M15 14.5h.01"/>',
  beans: '<path d="M6 10c0-3 4-4 6-2 2-2 6-1 6 2 0 4-3 7-6 7s-6-3-6-7z"/><path d="M9 10c1-1 2-1 3 0"/>',

  // Dairy
  eggs: '<path d="M12 4c-3 0-6 5-6 9a6 6 0 0 0 12 0c0-4-3-9-6-9z"/><path d="M9.5 10c.5-1.5 1.5-2.5 2.5-3"/>',
  milk: '<path d="M8 8h8v12H8z"/><path d="M8 8l2-4h4l2 4"/>',
  butter: '<path d="M4 15l4-5h12l-4 5z"/><path d="M4 15v3h12v-3M16 18l4-5v-3"/>',
  yogurt: '<path d="M6 10h12l-2 9H8z"/><path d="M6 10c2-2 10-2 12 0"/><path d="M15 9l3-5"/>',
  cheddar: '<path d="M4 16l14-9 2 3v6z"/><path d="M4 16h16"/>',
  mozzarella: '<circle cx="12" cy="13" r="6.5"/><path d="M9 11c1-1 2-1 3 0"/>',
  feta: '<path d="M6 9l6-3 6 3v7l-6 3-6-3z"/><path d="M6 9l6 3 6-3M12 12v7"/>',
  creamcheese: '<path d="M5 10h14l-1 8H6z"/><path d="M4 10h16"/><path d="M9 7c2-1 4-1 6 0"/>',
  parmesan: '<path d="M4 17l13-11 3 4v7z"/><path d="M4 17h16M8 14h2M12 12h2"/>',

  // Grains
  rice: '<path d="M5 12h14c0 4-3 7-7 7s-7-3-7-7z"/><path d="M7 12c1-3 9-3 10 0"/><path d="M10 9.5h.01M13 9h.01"/>',
  pasta: '<path d="M6 8c4-2 8 2 12 0M6 12c4-2 8 2 12 0M6 16c4-2 8 2 12 0"/>',
  bread: '<path d="M5 12c0-4 3-6 7-6s7 2 7 6v7H5z"/><path d="M9 9l1 2M12 8l1 2M15 9l1 2"/>',
  tortillas: '<path d="M4 16c2-7 14-7 16 0z"/><path d="M8 14c1-2 2-2 3 0M13 13c1-2 2-2 3 0"/>',
  oats: '<path d="M12 21V5"/><path d="M12 8c-2-1-3-3-2-4 2 0 3 2 2 4zM12 8c2-1 3-3 2-4-2 0-3 2-2 4zM12 13c-2-1-3-3-2-4 2 0 3 2 2 4zM12 13c2-1 3-3 2-4-2 0-3 2-2 4z"/>',

  // Pantry
  cannedtomato: '<ellipse cx="12" cy="6" rx="6" ry="2"/><path d="M6 6v12c0 1.1 2.7 2 6 2s6-.9 6-2V6"/><circle cx="12" cy="13" r="3"/><path d="M11 10l1 .5 1-.5"/>',
  tomatopaste: '<path d="M4 13l11-6 3 3-11 6z"/><path d="M15 7l2-2 3 3-2 2"/><path d="M4 13l3 3"/>',
  soy: '<path d="M10 3h4v3l2 3v11H8V9l2-3z"/><path d="M8 13h8"/>',
  honey: '<path d="M7 9h10v10a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2z"/><path d="M6 6h12v3H6z"/><path d="M12 9v3"/>',
  peanut: '<path d="M7 9h10v10a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2z"/><path d="M6 6h12v3H6z"/><path d="M12 12c-1.5 0-2 1.5-1 2.5-1 1 0 2.5 1 2.5s2-1.5 1-2.5c1-1 .5-2.5-1-2.5z"/>',
  stock: '<path d="M6 10h12v3a6 6 0 0 1-12 0z"/><path d="M10 7c-1-1 1-2 0-3M14 7c-1-1 1-2 0-3"/>',
  mustard: '<path d="M9 9h6v11H9z"/><path d="M10 9l1-5h2l1 5"/><path d="M9 13h6"/>',
  mayo: '<path d="M7 9h10v10a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2z"/><path d="M6 6h12v3H6z"/><path d="M10 14c1-1 3-1 4 0"/>',

  // ---- the rest of the list: Show more and search
  redonion: '<path d="M12 4c-1 3-6 5-6 10a6 6 0 0 0 12 0c0-5-5-7-6-10z"/><path d="M9 12c0 3 1 5 3 6M15 12c0 3-1 5-3 6M12 9v9"/>',
  shallot: '<path d="M12 5c-2 2-4 5-4 9a4 4 0 0 0 8 0c0-4-2-7-4-9z"/><path d="M12 5V3M11 18l-1 2M13 18l1 2"/>',
  greenonion: '<path d="M8 21l2-10M12 21V9M16 21l-2-10M8 21h8"/><path d="M10 11L8 4M12 9V3M14 11l2-7"/>',
  leek: '<path d="M10 21V10h4v11z"/><path d="M10 10L7 3M14 10l3-7M12 10V4M10 18h4"/>',
  cherrytomato: '<circle cx="9" cy="14" r="4"/><circle cx="16.5" cy="15" r="3.5"/><path d="M9 10V7.5l1.5-1M16.5 11.5V9.5"/>',
  sweetpotato: '<path d="M3 14c2-5 8-8 14-7 3 1 4 3 3 5-2 4-8 6-14 5-2 0-3-1-3-3z"/><path d="M9 11h.01M14 12h.01M11 14h.01"/>',
  broccoli: '<path d="M10 21v-6h4v6"/><path d="M7 15a3 3 0 0 1 0-6 3.5 3.5 0 0 1 6-3 3.5 3.5 0 0 1 6 3 3 3 0 0 1 0 6z"/>',
  cauliflower: '<path d="M6 13a3 3 0 0 1 2-5 4 4 0 0 1 8 0 3 3 0 0 1 2 5z"/><path d="M5 13c2 5 12 5 14 0"/><path d="M10 10h.01M14 10h.01M12 8h.01"/>',
  eggplant: '<path d="M14 7c4 1 6 5 4 9-2 5-8 6-11 3-3-3-1-7 2-9 2-2 3-3 5-3z"/><path d="M14 7l2-3M11.5 7.5l2.5 1.5 3-1"/>',
  spinach: '<path d="M5 19C4 11 9 5 19 5c0 10-6 15-14 14z"/><path d="M5 19L15 9M9 15l-1-3M12 12l3 0"/>',
  kale: '<path d="M12 21V9"/><path d="M12 9c-2-1-4 0-5 2 0 2 1 3 0 5 2 0 4-1 5-3M12 9c2-1 4 0 5 2 0 2-1 3 0 5-2 0-4-1-5-3M12 9c-1-2 0-5 0-6 1 1 1 4 0 6"/>',
  cabbage: '<circle cx="12" cy="13" r="7"/><path d="M8 8c2 3 2 7 0 10M16 8c-2 3-2 7 0 10M12 6v14"/>',
  redcabbage: '<circle cx="12" cy="12" r="7"/><path d="M12 12c2-2 0-4-2-3-3 1-3 5 0 6 4 1 6-3 5-6"/>',
  arugula: '<path d="M12 21V6"/><path d="M12 9l-4-2M12 9l4-2M12 13l-5-1M12 13l5-1M12 17l-4 0M12 17l4 0"/>',
  celery: '<path d="M9 21V8M12 21V6M15 21V8"/><path d="M9 8L7 4M12 6V3M15 8l2-4"/>',
  corn: '<path d="M12 3c3 2 4 6 4 10s-1 7-4 8c-3-1-4-4-4-8s1-8 4-10z"/><path d="M10 8h4M9.5 12h5M10 16h4M12 4v16"/>',
  greenbeans: '<path d="M5 6c4 3 6 8 5 14M10 5c3 4 5 9 4 15M15 5c2 4 4 8 4 14"/>',
  peas: '<path d="M4 14c4-6 12-8 16-6-2 6-10 9-16 6z"/><circle cx="9" cy="12" r="1.6"/><circle cx="12.5" cy="11" r="1.6"/><circle cx="16" cy="10" r="1.6"/>',
  asparagus: '<path d="M8 21l2-14M12 21V5M16 21l-2-14"/><path d="M10 7l-1-3 2 1M12 5l-1-2h2zM14 7l1-3-2 1"/>',
  butternut: '<path d="M10 4h4v5c4 2 5 5 4 8-1 3-4 4-6 4s-5-1-6-4c-1-3 0-6 4-8z"/><circle cx="12" cy="16" r="2"/>',
  pumpkin: '<path d="M4 14c0-4 3-6 8-6s8 2 8 6-3 6-8 6-8-2-8-6z"/><path d="M12 8v12M8 9c-1 3-1 8 0 11M16 9c1 3 1 8 0 11M12 8V5l2-1"/>',
  beetroot: '<path d="M12 9c4 0 7 3 6 7-1 3-3 4-6 6-3-2-5-3-6-6-1-4 2-7 6-7z"/><path d="M12 9L9 3M12 9l3-6"/>',
  radish: '<path d="M12 9c3 0 5 2 5 5s-3 5-5 7c-2-2-5-4-5-7s2-5 5-5z"/><path d="M12 9L9 4M12 9l3-5M12 9V4"/>',
  chili: '<path d="M5 19c7 1 12-5 13-12 0-1 2-1 2 0 0 8-6 14-14 14-1 0-2-2-1-2z"/><path d="M19 6l1-3"/>',
  jalapeno: '<path d="M7 18c5 1 10-3 10-9 0-2 3-2 3 0 0 7-5 12-12 11-2 0-2-2-1-2z"/><path d="M18 8l2-4"/>',
  fennel: '<path d="M7 14c0-3 2-5 5-5s5 2 5 5c0 4-2 7-5 7s-5-3-5-7z"/><path d="M10 9V4M12 9V3M14 9V4M10 5l-2-1M14 5l2-1"/>',
  sprouts: '<circle cx="9" cy="14" r="4"/><circle cx="16" cy="11" r="3.5"/><path d="M7 12.5c1 1 3 1 4 0M14 9.5c1 1 3 1 4 0"/>',
  bokchoy: '<path d="M9 21c-2-3-3-8-1-13 2-3 6-3 8 0 2 5 1 10-1 13z"/><path d="M12 21V8M12 14l-2-2M12 17l2-2"/>',
  kohlrabi: '<circle cx="12" cy="15" r="6"/><path d="M9 10L6 4M12 9V3M15 10l3-6"/>',
  artichoke: '<path d="M12 4c3 2 6 5 6 9s-3 7-6 7-6-3-6-7 3-7 6-9z"/><path d="M8 11c2 1 6 1 8 0M7 15c3 1 7 1 10 0M12 4v4"/>',
  okra: '<path d="M12 5l3 3v9l-3 4-3-4V8z"/><path d="M12 8v11M12 5V3"/>',
  blueberry: '<circle cx="8" cy="14" r="3.5"/><circle cx="15.5" cy="14" r="3.5"/><circle cx="11.5" cy="8" r="3.5"/><path d="M7 13l1 1M14.5 13l1 1M10.5 7l1 1"/>',
  raspberry: '<path d="M7 10c0-3 2-5 5-5s5 2 5 5c0 6-3 9-5 9s-5-3-5-9z"/><path d="M10 9h.01M14 9h.01M12 12h.01M10 15h.01M14 15h.01M12 17h.01"/>',
  pear: '<path d="M12 5c-2 0-3 2-3 4-3 2-4 5-3 8 1 3 4 4 6 4s5-1 6-4c1-3 0-6-3-8 0-2-1-4-3-4z"/><path d="M12 5V3l2-1"/>',
  peach: '<path d="M12 7c-4 0-7 3-7 7s3 6 7 6 7-2 7-6-3-7-7-7z"/><path d="M12 7c-1 3-1 9 0 13"/><path d="M12 7c1-3 4-3 5-2-1 2-3 3-5 2z"/>',
  plum: '<path d="M12 5c4 0 7 3 7 8s-3 7-7 7-7-2-7-7 3-8 7-8z"/><path d="M12 5c-2 4-2 11 0 15M12 5V3"/>',
  mango: '<path d="M6 15c-1-6 4-11 9-10 4 1 5 6 3 10-2 5-10 7-12 0z"/><path d="M15 5l2-2"/>',
  pineapple: '<path d="M12 9c3 0 5 3 5 6s-2 6-5 6-5-3-5-6 2-6 5-6z"/><path d="M9 12l6 6M15 12l-6 6M12 9L9 3M12 9l3-6M12 9V2"/>',
  watermelon: '<path d="M3 10h18a9 9 0 0 1-18 0z"/><path d="M5.5 10a6.5 6.5 0 0 0 13 0"/><path d="M9 13h.01M12 15h.01M15 13h.01"/>',
  melon: '<ellipse cx="12" cy="13" rx="8" ry="6"/><path d="M6 10c4 2 8 2 12 0M5 14c4 2 10 2 14 0M12 7v12"/>',
  kiwi: '<ellipse cx="12" cy="12" rx="8" ry="6"/><ellipse cx="12" cy="12" rx="3" ry="2"/><path d="M12 6v2M12 16v2M5 12h2M17 12h2M7 8l1.5 1.5M17 8l-1.5 1.5M7 16l1.5-1.5M17 16l-1.5-1.5"/>',
  pomegranate: '<circle cx="12" cy="14" r="7"/><path d="M10 7l1-3 1 2 1-2 1 3"/><path d="M10 13h.01M14 13h.01M12 16h.01"/>',
  clementine: '<circle cx="12" cy="14" r="6"/><path d="M12 8c1-2 4-3 6-2-1 2-4 3-6 2zM12 8V6"/>',
  grapefruit: '<path d="M3 12h18a9 9 0 0 1-18 0z"/><path d="M5 12a7 7 0 0 0 14 0M12 12v7M12 12l-5 4M12 12l5 4"/>',
  cherry: '<circle cx="8" cy="16" r="3.5"/><circle cx="16" cy="17" r="3.5"/><path d="M8 12.5C9 8 11 5 14 3M16 13.5c-1-4-1-8-2-10.5"/><path d="M14 3c2 0 4 1 5 3-2 1-4 0-5-3z"/>',
  apricot: '<circle cx="12" cy="13" r="7"/><path d="M12 6c-2 3-2 11 0 14M12 6l2-2"/>',
  fig: '<path d="M12 4c1 0 1 2 1 3 3 1 6 4 6 8s-3 6-7 6-7-2-7-6 3-7 6-8c0-1 0-3 1-3z"/><path d="M12 4V2"/>',
  dates: '<ellipse cx="9" cy="12" rx="3" ry="6" transform="rotate(-20 9 12)"/><ellipse cx="16" cy="13" rx="3" ry="6" transform="rotate(20 16 13)"/>',
  rosemary: '<path d="M12 21V3"/><path d="M12 6l-3-1M12 6l3-1M12 9l-3-1M12 9l3-1M12 12l-3-1M12 12l3-1M12 15l-3-1M12 15l3-1M12 18l-3-1M12 18l3-1"/>',
  thyme: '<path d="M12 21V8M12 12l-4-4M12 15l4-4"/><path d="M11 6h.01M13 7h.01M8 7h.01M7 9h.01M16 10h.01M17 12h.01"/>',
  chives: '<path d="M8 21L9 4M12 21V3M16 21L15 4M10 21l1-12M14 21l-1-12"/>',
  oregano: '<path d="M12 21V5"/><circle cx="9" cy="8" r="1.8"/><circle cx="15" cy="8" r="1.8"/><circle cx="9" cy="12" r="1.8"/><circle cx="15" cy="12" r="1.8"/><circle cx="9" cy="16" r="1.8"/><circle cx="15" cy="16" r="1.8"/>',
  sage: '<path d="M12 21v-5"/><path d="M12 16c-4 0-6-4-5-10 4 1 6 5 5 10zM12 16c4 0 6-4 5-10-4 1-6 5-5 10z"/><path d="M9 9l2 4M15 9l-2 4"/>',
  lemongrass: '<path d="M10 21l1-16M14 21l-1-16M10 21h4"/><path d="M11 5L9 2M13 5l2-3"/>',
  wholechicken: '<path d="M5 15c0-4 3-7 7-7s7 3 7 7-3 4-7 4-7 0-7-4z"/><path d="M7 12L4 9M17 12l3-3M4 9h.01M20 9h.01"/>',
  wings: '<path d="M4 14c2-6 8-9 14-8l2 3-5 2 3 2-6 2 2 2c-4 1-8 0-10-3z"/>',
  groundchicken: '<path d="M4 17c0-4 3-7 8-7s8 3 8 7z"/><path d="M8 15h.01M11 13h.01M14 15h.01M16 13h.01M10 16.5h.01M13 16.5h.01"/>',
  turkey: '<path d="M4 16c2-6 6-9 12-9 2 0 4 1 4 3 0 5-6 9-12 9-2 0-4-1-4-3z"/><path d="M9 11l4 6M13 9l4 6"/>',
  groundturkey: '<path d="M4 17c0-4 3-7 8-7s8 3 8 7z"/><path d="M8 14l1 1M11 12.5l1 1M14 14l1 1M10 16l1-1M15 12l1-1"/>',
  steak: '<path d="M5 12c0-4 4-7 9-7s6 3 6 6-2 8-8 8-7-3-7-7z"/><path d="M10 7l3 6 5-2M7 15c2 2 6 2 9 0"/>',
  stewbeef: '<path d="M4 13l4-2 4 2v4l-4 2-4-2zM12 11l4-2 4 2v4l-4 2-4-2zM8 6l4-2 4 2v3"/>',
  groundlamb: '<path d="M4 17c0-4 3-7 8-7s8 3 8 7z"/><path d="M8 14c1-1 2 0 2 1M13 13c1-1 2 0 2 1M10 16.5c1-1 2 0 2 1"/>',
  lambchops: '<path d="M6 15c0-4 3-6 6-6s6 2 6 6-3 5-6 5-6-1-6-5z"/><path d="M14 10l5-6M18 3l2 1-1 2"/>',
  porkchops: '<path d="M4 13c0-4 4-7 9-7 4 0 7 2 7 6s-4 7-9 7-7-2-7-6z"/><path d="M14 8c-2 2-2 6 0 8M5 10c-1 2-1 5 1 7"/>',
  bacon: '<path d="M3 9c3-2 5 2 8 0s5 2 8 0l2 2c-3 2-5-2-8 0s-5-2-8 0zM3 14c3-2 5 2 8 0s5 2 8 0l2 2c-3 2-5-2-8 0s-5-2-8 0z"/>',
  ham: '<path d="M5 14c0-5 5-9 10-9 3 0 5 2 5 5 0 6-6 10-11 10-2 0-4-2-4-6z"/><path d="M18 7l3-3M9 12c2-2 5-3 7-3"/>',
  salami: '<circle cx="9" cy="13" r="5"/><circle cx="16.5" cy="9.5" r="4"/><path d="M8 12h.01M10 15h.01M15.5 9h.01M17.5 11h.01"/>',
  hotdogs: '<path d="M3 13c0-2 1-3 3-3h12c2 0 3 1 3 3s-1 3-3 3H6c-2 0-3-1-3-3z"/><path d="M4 13c3 2 13 2 16 0M7 12l2-1 2 1 2-1 2 1 2-1"/>',
  shrimp: '<path d="M17 6c-6-1-11 3-11 8 0 3 2 5 5 5 3 0 4-2 3-4-1-1-3-1-3 1"/><path d="M17 6l3-2v4zM9 9l2 2M7 13h3M9 17l2-2"/>',
  whitefish: '<path d="M3 12c3-4 8-6 13-4l5-3v14l-5-3c-5 2-10 0-13-4z"/><path d="M7 11h.01M9 9c1 2 1 4 0 6"/>',
  smokedsalmon: '<path d="M4 18c3-8 8-12 15-13-2 7-7 12-15 13z"/><path d="M8 15l5-5M10 17l5-5M6 13l5-5"/>',
  sardines: '<path d="M3 8.5c2-2 5-2.5 7.5-1.5l2.5-2v6l-2.5-2c-2.5 1-5.5.5-7.5-.5zM9 16c2-2 5-2.5 7.5-1.5l2.5-2v6l-2.5-2c-2.5 1-5.5.5-7.5-.5z"/><path d="M5 8.5h.01M11 16h.01"/>',
  redlentils: '<circle cx="8" cy="10" r="1.8"/><circle cx="12" cy="8" r="1.8"/><circle cx="16" cy="10" r="1.8"/><circle cx="10" cy="13.5" r="1.8"/><circle cx="14" cy="13.5" r="1.8"/><circle cx="8" cy="17" r="1.8"/><circle cx="12" cy="17" r="1.8"/><circle cx="16" cy="17" r="1.8"/>',
  kidneybeans: '<path d="M4 10c0-2 3-3 4-1 1-2 4-1 4 1 0 3-2 5-4 5s-4-2-4-5zM12 15c0-2 3-3 4-1 1-2 4-1 4 1 0 3-2 5-4 5s-4-2-4-5z"/>',
  whitebeans: '<ellipse cx="8" cy="11" rx="3" ry="2.2"/><ellipse cx="15.5" cy="10" rx="3" ry="2.2"/><ellipse cx="11.5" cy="16" rx="3" ry="2.2"/>',
  edamame: '<path d="M4 15c2-6 10-10 16-8-1 6-9 11-16 8z"/><circle cx="9" cy="13" r="1.8"/><circle cx="12.5" cy="11.5" r="1.8"/><circle cx="16" cy="10" r="1.8"/><path d="M20 7l2-2"/>',
  tempeh: '<rect x="5" y="7" width="14" height="10" rx="1.5"/><path d="M8 10h.01M11 10h.01M14 10h.01M17 10h.01M8 14h.01M11 14h.01M14 14h.01M17 14h.01"/>',
  hummus: '<path d="M4 12h16c0 4-4 7-8 7s-8-3-8-7z"/><path d="M8 12c1-3 7-3 8 0M10 12c1-1.5 3-1.5 4 0M12 9h.01"/>',
  halloumi: '<path d="M4 9h16v8H4z"/><path d="M7 9l3 8M12 9l3 8M17 9l2 5"/>',
  goatcheese: '<path d="M5 9h12a3 4 0 0 1 0 8H5a3 4 0 0 1 0-8z"/><path d="M5 9a3 4 0 0 0 0 8"/>',
  cottage: '<path d="M5 10h14l-1 9H6z"/><path d="M8 9c0-2 2-2 2 0M11 8c0-2 2-2 2 0M14 9c0-2 2-2 2 0"/>',
  ricotta: '<path d="M5 13c0-4 3-7 7-7s7 3 7 7z"/><path d="M5 13l1 6h12l1-6M8 16h8"/>',
  labneh: '<path d="M4 11h16c0 4-4 8-8 8s-8-4-8-8z"/><path d="M8 11c2-2 6-2 8 0M12 6c-1 1-1 2 0 2s1-1 0-2z"/>',
  greekyogurt: '<path d="M6 9h12l-1 10H7z"/><path d="M6 9c2-1 10-1 12 0M12 9V3M11 3h2"/>',
  sourcream: '<path d="M6 11h12l-1 8H7z"/><path d="M9 11c0-2 1-4 3-4s3 2 3 4M12 7l1-2"/>',
  cream: '<path d="M8 9h8v11H8z"/><path d="M8 9l2-3h4l2 3M12 13c-1 1.5-1 3 0 3s1-1.5 0-3z"/>',
  brie: '<path d="M4 15l10-8a8 8 0 0 1 6 8z"/><path d="M4 15h16M14 7c-1 2-1 5 0 8"/>',
  bluecheese: '<path d="M4 16l14-9 2 3v6z"/><path d="M4 16h16M10 13l2-1M14 12l2 1M12 15h2"/>',
  plantmilk: '<path d="M8 8h8v12H8z"/><path d="M8 8l2-4h4l2 4M10 16c0-3 2-4 4-4 0 3-2 4-4 4z"/>',
  pita: '<path d="M3 14c0-4 4-7 9-7s9 3 9 7z"/><path d="M6 14c1-3 3-4 6-4s5 1 6 4"/>',
  noodles: '<path d="M5 12h14c0 4-3 7-7 7s-7-3-7-7z"/><path d="M7 12c1-2 2 0 3-2s2 0 3-2 2 0 3-2M15 9l4-6M17 10l4-6"/>',
  ricenoodles: '<circle cx="12" cy="13" r="7"/><path d="M8 11c2-2 6-2 8 0M7 14c3-2 7-2 10 0M8 17c2-1 6-1 8 0"/>',
  couscous: '<path d="M5 13h14c0 4-3 6-7 6s-7-2-7-6z"/><path d="M7 13c1-3 9-3 10 0M10 11h.01M12 10h.01M14 11h.01"/>',
  bulgur: '<path d="M7 8c0-2 2-3 5-3s5 1 5 3l1 11H6z"/><path d="M8 8h8M10 13h.01M13 14h.01M11 16h.01M14 17h.01"/>',
  quinoa: '<circle cx="8" cy="10" r="1.7"/><circle cx="12" cy="8" r="1.7"/><circle cx="16" cy="10" r="1.7"/><circle cx="10" cy="14" r="1.7"/><circle cx="14" cy="14" r="1.7"/><circle cx="12" cy="18" r="1.7"/>',
  brownrice: '<path d="M5 12h14c0 4-3 7-7 7s-7-3-7-7z"/><path d="M8 10l1-1M11 9l1-1M14 10l1-1M10 11l1-1M13 11l1-1"/>',
  breadcrumbs: '<path d="M6 10l2-1 1 2-2 1zM12 8l2 1-1 2-2-1zM16 12l2 1-1 2-2-1zM9 15l2-1 1 2-2 1zM14 17l1-2 2 1-1 2z"/>',
  puffpastry: '<path d="M4 10h16v3H4zM4 13h16v3H4z"/><path d="M5 16h14M5 10c2-2 12-2 14 0"/>',
  pizzadough: '<circle cx="12" cy="14" r="6"/><path d="M10 12c1-1 3-1 4 0M5 7h.01M8 5h.01M17 5h.01M19 8h.01"/>',
  gnocchi: '<path d="M4 9c0-3 7-3 7 0v2c0 3-7 3-7 0zM13 13c0-3 7-3 7 0v2c0 3-7 3-7 0z"/><path d="M6 9.5v1.5M9 9.5v1.5M15 13.5v1.5M18 13.5v1.5"/>',
  polenta: '<path d="M4 17l8-10 8 10z"/><path d="M8 14h.01M12 12h.01M15 15h.01"/>',
  baguette: '<path d="M4 18c-1-1 0-3 2-5l8-8c2-2 4-2 5-1s0 3-2 5l-8 8c-2 2-4 2-5 1z"/><path d="M8 13l2 2M11 10l2 2M14 7l2 2"/>',
  tahini: '<path d="M7 9h10v10a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2z"/><path d="M6 6h12v3H6z"/><path d="M10 14l1-1M13 15l1-1M11 17l1-1"/>',
  coconut: '<path d="M3 12h18a9 9 0 0 1-18 0z"/><path d="M6 12a6 6 0 0 0 12 0M5 9l1 1M9 7l1 1"/>',
  curry: '<path d="M4 12h16c0 4-4 7-8 7s-8-3-8-7z"/><path d="M9 9c-1-1 1-2 0-3M13 9c-1-1 1-2 0-3M7 14h10"/>',
  pesto: '<path d="M7 9h10v10a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2z"/><path d="M6 6h12v3H6z"/><path d="M10 17c0-3 2-4 4-4 0 3-2 4-4 4z"/>',
  ketchup: '<path d="M8 9h8v11H8z"/><path d="M10 9l1-4h2l1 4"/><circle cx="12" cy="15" r="2.5"/>',
  hotsauce: '<path d="M9 10h6v10H9z"/><path d="M11 10V5h2v5M12 13c-1 1-1 3 0 3s1-1 1-2"/>',
  maple: '<path d="M9 8h6v12H9z"/><path d="M10 8V5h4v3M12 11v6M10 13l2 1 2-1"/>',
  jam: '<path d="M7 9h10v10a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2z"/><path d="M6 6l2 3h8l2-3z"/><circle cx="12" cy="15" r="2"/>',
  olives: '<ellipse cx="9" cy="14" rx="3" ry="4"/><ellipse cx="15" cy="13" rx="3" ry="4"/><path d="M9 13h.01M15 12h.01M12 4l-3 4M12 4l3 4"/>',
  capers: '<circle cx="9" cy="12" r="1.8"/><circle cx="12" cy="9.5" r="1.8"/><circle cx="15" cy="12" r="1.8"/><circle cx="10.5" cy="15.5" r="1.8"/><circle cx="13.5" cy="15.5" r="1.8"/>',
  sundried: '<path d="M4 14c1-4 5-5 7-3 1-3 6-2 6 1 3 0 4 3 2 5-2 2-6 2-8 1-3 1-8 0-7-4z"/><path d="M8 13l2 2M13 12l1 2M15 15l2 1"/>',
  cannedcorn: '<ellipse cx="12" cy="6" rx="6" ry="2"/><path d="M6 6v12c0 1.1 2.7 2 6 2s6-.9 6-2V6"/><path d="M10 11h.01M14 11h.01M12 13h.01M10 15h.01M14 15h.01"/>',
  chocolate: '<rect x="5" y="5" width="14" height="14" rx="1.5"/><path d="M5 10h14M5 15h14M10 5v14M15 5v14"/>',
  almonds: '<path d="M8 6c-3 3-3 8 0 11 3-3 3-8 0-11zM16 7c-3 3-3 8 0 11 3-3 3-8 0-11z"/>',
  walnuts: '<circle cx="12" cy="12" r="7"/><path d="M12 5v14M9 8c-2 2 0 4-1 6M15 8c2 2 0 4 1 6"/>',
  pinenuts: '<ellipse cx="8" cy="10" rx="1.6" ry="3" transform="rotate(-25 8 10)"/><ellipse cx="13" cy="8" rx="1.6" ry="3" transform="rotate(15 13 8)"/><ellipse cx="11" cy="15" rx="1.6" ry="3" transform="rotate(-10 11 15)"/><ellipse cx="16" cy="14" rx="1.6" ry="3" transform="rotate(30 16 14)"/>',
  sesame: '<path d="M7 8c-1 1-1 3 0 3s1-2 0-3zM12 6c-1 1-1 3 0 3s1-2 0-3zM17 9c-1 1-1 3 0 3s1-2 0-3zM9 14c-1 1-1 3 0 3s1-2 0-3zM15 15c-1 1-1 3 0 3s1-2 0-3z"/>',
  raisins: '<path d="M6 9c2-2 4 0 3 2s-3 3-4 1 0-2 1-3zM13 7c2-2 4 0 3 2s-3 3-4 1 0-2 1-3zM9 15c2-2 4 0 3 2s-3 3-4 1 0-2 1-3zM16 14c2-2 4 0 3 2s-3 3-4 1 0-2 1-3z"/>',
  silan: '<path d="M9 8h6v12H9z"/><path d="M10 8V5h4v3"/><ellipse cx="12" cy="14" rx="1.8" ry="3"/>',
};

// Memoized: the tray shows ~180 of these, and they only change if their props do.
export default memo(function IngredientIcon({ id, color, size = 26 }) {
  const drawing = ICONS[id];
  return (
    <span
      aria-hidden="true"
      style={{
        flex: 'none', width: size, height: size, borderRadius: '50%', background: color,
        boxShadow: 'inset 0 -2px 0 rgba(0, 0, 0, 0.1), 0 0 0 1px rgba(0, 0, 0, 0.06)',
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
      }}
    >
      {drawing && (
        <svg
          width={size * 0.72} height={size * 0.72} viewBox="0 0 24 24" fill="none" stroke="#23201C"
          strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"
          // Our own static drawings above, never user input.
          dangerouslySetInnerHTML={{ __html: drawing }}
        />
      )}
    </span>
  );
});
