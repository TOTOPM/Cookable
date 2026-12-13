import styles from './TopBar.module.css';

// The logo is a row of fridge letter magnets, each its own color and tilt.
const LETTERS = [
  ['C', '#E0452F', -6], ['o', '#E8A300', 4], ['o', '#2D7DD2', -3], ['k', '#2F9A50', 5],
  ['a', '#E0452F', -4], ['b', '#8E5BD0', 3], ['l', '#E8A300', -5], ['e', '#2D7DD2', 4],
];

export function Logo({ size = 24 }) {
  return (
    <span className={styles.logo} role="img" aria-label="Cookable" style={{ fontSize: size }}>
      {LETTERS.map(([ch, color, rot], i) => (
        <span key={i} aria-hidden="true" style={{ color, transform: `rotate(${rot}deg)` }}>{ch}</span>
      ))}
    </span>
  );
}

// The freezer seam across the top of the door: back action, logo, and a right-hand slot.
export default function TopBar({ left, onLeft, right }) {
  return (
    <header className={styles.bar}>
      {left ? <button className={styles.side} onClick={onLeft}>{left}</button> : <span className={styles.side} />}
      <Logo />
      <span className={`${styles.side} ${styles.right}`}>{right}</span>
    </header>
  );
}
