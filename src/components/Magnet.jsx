import styles from './Magnet.module.css';

// A stable little tilt per label, so magnets look hand-placed but don't jiggle on re-render.
function tilt(seed, max = 3) {
  let h = 0;
  for (const c of seed) h = (h * 31 + c.charCodeAt(0)) % 997;
  return ((h % (max * 20 + 1)) / 10 - max).toFixed(1);
}

// A fridge magnet that's also a button. "On" sits on the door with a shadow;
// "off" waits in the tray as a dashed outline.
export default function Magnet({ on, color = '#FFFFFF', label, onClick, size = 'md', pressed }) {
  return (
    <button
      type="button"
      className={`${styles.magnet} ${on ? styles.on : styles.off} ${styles[size]}`}
      style={{ '--c': color, '--r': `${tilt(label)}deg` }}
      onClick={onClick}
      aria-pressed={pressed ?? on}
    >
      {label}
    </button>
  );
}
