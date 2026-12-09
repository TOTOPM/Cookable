import { useEffect, useState } from 'react';
import { Logo } from './TopBar';
import { recipes } from '../data/recipes';
import styles from './Thinking.module.css';

const DIET_LABEL = { any: 'your diet', pescatarian: 'pescatarian', vegetarian: 'vegetarian', vegan: 'vegan' };
const STEP_MS = 620;

// A short, honest "working" beat: each line describes something the planner really did.
export default function Thinking({ fridgeSize, plan, prefs, onDone }) {
  const rescued = plan.stats.rescued.slice(0, 3).map(i => i.name.toLowerCase());
  const lines = [
    `Reading your fridge: ${fridgeSize} items`,
    `Checking ${recipes.length} recipes against ${DIET_LABEL[prefs.diet] ?? 'your diet'}`,
    rescued.length ? `Using what spoils first: ${rescued.join(', ')}` : 'Ordering nights by what spoils first',
    plan.shopping.length ? `Shopping list down to ${plan.shopping.length} item${plan.shopping.length > 1 ? 's' : ''}` : 'No shopping needed this week',
  ];
  const [shown, setShown] = useState(1);

  useEffect(() => {
    if (shown > lines.length) {
      const t = setTimeout(onDone, 380);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setShown(s => s + 1), STEP_MS);
    return () => clearTimeout(t);
  }, [shown, lines.length, onDone]);

  return (
    <div className={`shell ${styles.page}`} role="status" aria-live="polite">
      <Logo />
      <div className={styles.pot} aria-hidden="true">
        <span className={styles.steam} /><span className={styles.steam} /><span className={styles.steam} />
        <span className={styles.potEmoji}>🥘</span>
      </div>
      <h1 className={styles.title}>Planning your week…</h1>
      <ul className={styles.lines}>
        {lines.slice(0, shown).map((line, i) => (
          <li key={i} className={i < shown - 1 || shown > lines.length ? styles.done : ''}>
            <span className={styles.tick} aria-hidden="true" />
            {line}
          </li>
        ))}
      </ul>
    </div>
  );
}
