import IngredientIcon from './IngredientIcon';
import styles from './Magnet.module.css';

// A stable little tilt per label, so magnets look hand-placed but don't jiggle on re-render.
function tilt(seed, max = 3) {
  let h = 0;
  for (const c of seed) h = (h * 31 + c.charCodeAt(0)) % 997;
  return ((h % (max * 20 + 1)) / 10 - max).toFixed(1);
}

// A fridge magnet that's also a button. "On" sits on the door with a shadow;
// "off" waits in the tray as a dashed outline.
// action says what a tap does, with a sign nobody has to decode:
//   'add'    -> "+ Tomatoes" in the tray
//   'remove' -> "✓ Onions ×" on the door
// icon: an ingredient id, to show its drawn icon on its color (with `tint`) in the tray.
export default function Magnet({ on, color = '#FFFFFF', label, onClick, size = 'md', pressed, action, icon, tint }) {
  const name = action === 'add' ? `Add ${label}` : action === 'remove' ? `Take ${label} off` : undefined;
  return (
    <button
      type="button"
      className={`${styles.magnet} ${on ? styles.on : styles.off} ${styles[size]} ${action ? styles[action] : ''}`}
      style={{ '--c': color, '--r': `${tilt(label)}deg` }}
      onClick={onClick}
      aria-pressed={action ? undefined : (pressed ?? on)}
      aria-label={name}
    >
      {action === 'add' && <span className={styles.plus} aria-hidden="true">+</span>}
      {icon && <IngredientIcon id={icon} color={tint} size={size === 'tile' ? 32 : undefined} />}
      {action === 'remove' && <span className={styles.tick} aria-hidden="true">✓</span>}
      {label}
      {action === 'remove' && <span className={styles.x} aria-hidden="true">×</span>}
    </button>
  );
}
