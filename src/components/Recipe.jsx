import TopBar from './TopBar';
import Doodle from './Doodle';
import { labels, scale, formatAmount } from '../utils/match';
import { byId, STAPLES } from '../data/ingredients';
import styles from './Recipe.module.css';

const MAX_PEOPLE = 6;
const STEP_COLORS = ['#E0452F', '#E8A300', '#2D7DD2', '#2F9A50', '#8E5BD0'];

function Line({ item, people, tag }) {
  const s = scale(item, people);
  return (
    <li className={styles.line}>
      <span className={styles.amount}>{formatAmount(s)}</span>
      <span className={styles.ing}>{byId[item.id].name}</span>
      {tag && <span className={styles[tag.kind]}>{tag.text}</span>}
    </li>
  );
}

export default function Recipe({ match, people, onPeople, onBack }) {
  const { recipe, have, missing, extras } = match;
  const tags = [`${recipe.time} min`, ...labels(match)];

  return (
    <div className="door screen-in">
      <TopBar left="← Notes" onLeft={onBack} />

      <article className={styles.card}>
        <span className={styles.pin} aria-hidden="true" />
        <div className={styles.head}>
          <div className={styles.titles}>
            <h1 className={styles.title}>{recipe.name}</h1>
            <p className={styles.tagline}>{recipe.tagline}</p>
          </div>
          <span className={styles.doodle}><Doodle kind={recipe.doodle} size={96} /></span>
        </div>
        <ul className={styles.tags} aria-label="About this dish">
          {tags.map(t => <li key={t}>{t}</li>)}
        </ul>

        <div className={styles.people}>
          <span className={styles.peopleLabel}>Cooking for</span>
          <div className={styles.stepper}>
            <button aria-label="Fewer people" disabled={people <= 1} onClick={() => onPeople(people - 1)}>−</button>
            <output aria-live="polite">{people} {people === 1 ? 'person' : 'people'}</output>
            <button aria-label="More people" disabled={people >= MAX_PEOPLE} onClick={() => onPeople(people + 1)}>+</button>
          </div>
        </div>

        <h2 className={styles.h2}>Ingredients</h2>
        <ul className={styles.lines}>
          {have.map(i => <Line key={i.id} item={i} people={people} tag={{ kind: 'have', text: 'On your door' }} />)}
          {missing.map(i => <Line key={i.id} item={i} people={people} tag={{ kind: 'buy', text: 'To buy' }} />)}
          {extras.map(i => <Line key={i.id} item={i} people={people} tag={{ kind: 'bonus', text: 'Bonus, you have it' }} />)}
        </ul>
        <p className={styles.staples}>Plus {STAPLES}.</p>

        <h2 className={styles.h2}>Method</h2>
        <ol className={styles.steps}>
          {recipe.steps.map((s, i) => (
            <li key={i}>
              <span className={styles.num} style={{ background: STEP_COLORS[i % STEP_COLORS.length] }}>{i + 1}</span>
              <p>{s}</p>
            </li>
          ))}
        </ol>
      </article>
      <div className={styles.foot}>
        <button className={styles.back} onClick={onBack}>Back to the other ideas</button>
      </div>
    </div>
  );
}
