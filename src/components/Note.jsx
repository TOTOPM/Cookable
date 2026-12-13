import styles from './Note.module.css';

// A sticky note taped to the door: the heading of each screen.
export default function Note({ title, children, color = 'var(--note-yellow)', tilt = -2 }) {
  return (
    <div className={styles.note} style={{ background: color, transform: `rotate(${tilt}deg)` }}>
      <span className={styles.tape} aria-hidden="true" />
      <h1 className={styles.title}>{title}</h1>
      {children && <p className={styles.text}>{children}</p>}
    </div>
  );
}
