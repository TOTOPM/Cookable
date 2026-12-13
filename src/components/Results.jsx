import TopBar from './TopBar';
import Doodle from './Doodle';
import { labels } from '../utils/match';
import { byId } from '../data/ingredients';
import styles from './Results.module.css';

const NOTE_COLORS = ['var(--note-yellow)', 'var(--note-pink)', 'var(--note-blue)', 'var(--note-green)'];
const PIN_COLORS = ['#E0452F', '#2D7DD2', '#2F9A50', '#8E5BD0'];
const TILTS = [-2, 1.5, -1, 2];
const MEAL_LABEL = { breakfast: 'Breakfast', brunch: 'Brunch', lunch: 'Lunch', dinner: 'Dinner' };
const DIET_LABEL = { any: null, vegetarian: 'Vegetarian', vegan: 'Vegan' };

export const PAGE = 3;

export default function Results({ dishes, setup, tab, onTab, shown, onMore, onOpen, onBack }) {
  const list = dishes[tab];
  const visible = list.slice(0, shown);
  const summary = [
    MEAL_LABEL[setup.meal],
    DIET_LABEL[setup.diet],
    setup.lowCarb ? 'Low-carb' : null,
    setup.time === Infinity ? 'any time' : `up to ${setup.time} min`,
  ].filter(Boolean).join(' · ');

  return (
    <div className="door screen-in">
      <TopBar left="← Setup" onLeft={onBack} />

      <div className={styles.top}>
        <h1 className={styles.tape}>YOU CAN MAKE</h1>
        <p className={styles.summary}>{summary}</p>
      </div>

      <div className={styles.tabs} role="tablist" aria-label="Which dishes">
        <button role="tab" aria-selected={tab === 'ready'} className={tab === 'ready' ? styles.tabOn : styles.tab} onClick={() => onTab('ready')}>
          Ready now · {dishes.ready.length}
        </button>
        <button role="tab" aria-selected={tab === 'shop'} className={tab === 'shop' ? styles.tabOn : styles.tab} onClick={() => onTab('shop')}>
          Quick shop · {dishes.shop.length}
        </button>
      </div>

      {visible.length ? (
        <ol className={styles.notes}>
          {visible.map((m, i) => (
            <li key={m.recipe.id} style={{ '--i': i % PAGE }}>
              <button
                className={styles.note}
                style={{ background: NOTE_COLORS[i % 4], transform: `rotate(${TILTS[i % 4]}deg)` }}
                onClick={() => onOpen(m)}
              >
                <span className={styles.pin} style={{ background: PIN_COLORS[i % 4] }} aria-hidden="true" />
                <span className={styles.text}>
                  <span className={styles.name}>{m.recipe.name}</span>
                  <span className={styles.meta}>{[`${m.recipe.time} min`, ...labels(m)].join(' · ')}</span>
                  {m.missing.length ? (
                    <span className={styles.buy}>Buy: {m.missing.map(x => byId[x.id].name.toLowerCase()).join(', ')}</span>
                  ) : (
                    <span className={styles.uses}>✓ Uses {m.have.length + m.extras.length} things on your door</span>
                  )}
                </span>
                <span className={styles.doodle}><Doodle kind={m.recipe.doodle} /></span>
              </button>
            </li>
          ))}
        </ol>
      ) : (
        <div className={styles.empty}>
          {tab === 'ready' ? (
            <>
              <p>Nothing you can make with only what's on the door.</p>
              {dishes.shop.length > 0 && <button className={styles.emptyLink} onClick={() => onTab('shop')}>See {dishes.shop.length} dishes that need a quick shop →</button>}
            </>
          ) : (
            <p>Nothing within three items of your kitchen. Try more time, or fewer restrictions.</p>
          )}
        </div>
      )}

      <div className={styles.foot}>
        {visible.length < list.length && (
          <button className={styles.more} onClick={onMore}>
            Tear off {Math.min(PAGE, list.length - visible.length)} more {list.length - visible.length === 1 ? 'idea' : 'ideas'}
          </button>
        )}
      </div>
    </div>
  );
}
