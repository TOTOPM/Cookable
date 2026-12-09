import styles from './TopBar.module.css';

// Shared header: a back/left action, the wordmark, and an optional right-side slot.
export default function TopBar({ left, onLeft, right }) {
  return (
    <header className={styles.bar}>
      {left ? <button className={styles.side} onClick={onLeft}>{left}</button> : <span className={styles.side} />}
      <span className={styles.logo}>cookable<span className={styles.dot}>.</span></span>
      <span className={`${styles.side} ${styles.right}`}>{right}</span>
    </header>
  );
}

export function Logo() {
  return <span className={styles.logo}>cookable<span className={styles.dot}>.</span></span>;
}
