import TopBar from './TopBar';
import { byId, STAPLES } from '../data/ingredients';
import styles from './Recipe.module.css';

export default function Recipe({ night, onBack }) {
  const { recipe, have, missing, extras } = night;
  const rows = [
    ...have.map(id => ({ id, status: 'have' })),
    ...missing.map(id => ({ id, status: 'buy' })),
    ...extras.filter(id => !have.includes(id)).map(id => ({ id, status: 'extra' })),
  ];

  return (
    <div className="shell screen-in">
      <TopBar left="← Your week" onLeft={onBack} right={<span className={styles.day}>{night.day}</span>} />
      <main className={styles.main}>
        <div className={styles.hero} style={{ background: recipe.tint }}>
          <span className={styles.heroEmoji} aria-hidden="true">{recipe.emoji}</span>
        </div>
        <h1 className={styles.title}>{recipe.name}</h1>
        <p className={styles.tagline}>{recipe.tagline}</p>
        <div className={styles.meta}>
          <span>⏱ {recipe.time} min</span>
          <span>🧊 {night.uses.length} from your fridge</span>
          {missing.length > 0 && <span>🛒 {missing.length} to buy</span>}
        </div>

        <h2 className={styles.h2}>Ingredients</h2>
        <ul className={styles.ings}>
          {rows.map(({ id, status }) => (
            <li key={id} className={styles[status]}>
              <span className={styles.ingEmoji} aria-hidden="true">{byId[id].emoji}</span>
              <span className={styles.ingName}>{byId[id].name}</span>
              <span className={styles.tag}>
                {status === 'have' ? 'In your fridge' : status === 'buy' ? 'To buy' : 'Bonus, you have it'}
              </span>
            </li>
          ))}
        </ul>
        <p className={styles.staples}>Plus {STAPLES}.</p>

        <h2 className={styles.h2}>Method</h2>
        <ol className={styles.steps}>
          {recipe.steps.map((s, i) => (
            <li key={i}><span className={styles.stepNum}>{i + 1}</span><p>{s}</p></li>
          ))}
        </ol>
      </main>
    </div>
  );
}
