// Pen-drawn icons for the ingredients in the tray, in the same hand as the dish sketches.
// Each sits on a circle of the ingredient's own magnet color: the shape tells basil from
// mint, the color tells a tomato from an apple. Ingredients without a drawing yet show
// just the color.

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
};

export default function IngredientIcon({ id, color, size = 26 }) {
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
}
