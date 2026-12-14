import { useState } from 'react';
import TopBar from './TopBar';
import SetupFields from './SetupFields';
import Doodle from './Doodle';
import { labels, highlights, SWAPS, dishName, oneAway } from '../utils/match';
import { byId } from '../data/ingredients';
import styles from './Results.module.css';

const NOTE_COLORS = ['var(--note-yellow)', 'var(--note-pink)', 'var(--note-blue)', 'var(--note-green)'];
const PIN_COLORS = ['#E0452F', '#2D7DD2', '#2F9A50', '#8E5BD0'];
const TILTS = [-2, 1.5, -1, 2];
const MEAL_LABEL = { breakfast: 'Breakfast', brunch: 'Brunch', lunch: 'Lunch', dinner: 'Dinner' };
const DIET_LABEL = { any: null, vegetarian: 'Vegetarian', vegan: 'Vegan' };

export const PAGE = 3;

// Says why a note is for you: what of yours it uses, any swap, or what to buy.
function Why({ m }) {
  if (m.missing.length) {
    const name = x => {
      const alt = SWAPS[x.id]?.[0];
      return `${byId[x.id].plural.toLowerCase()}${alt ? ` (or ${byId[alt].plural.toLowerCase()})` : ''}`;
    };
    return <span className={styles.buy}>Buy: {m.missing.map(name).join(', ')}</span>;
  }
  const mine = highlights(m);
  return (
    <>
      <span className={styles.uses}>
        ✓ {mine.length ? `Uses your ${mine.join(' and ')}` : `Uses ${m.have.length + m.extras.length} things on your door`}
      </span>
      {m.swaps.map(s => (
        <span key={s.id} className={styles.swap}>Swap: {byId[s.id].name.toLowerCase()} for {byId[s.swapFor].name.toLowerCase()}</span>
      ))}
    </>
  );
}

export default function Results({ dishes, setup, onSetup, people, onPeople, clockMeal, clockTime, tab, onTab, shown, onMore, onOpen, onAdd, onBack }) {
  const [adjusting, setAdjusting] = useState(false);
  const list = dishes[tab];
  const visible = list.slice(0, shown);
  const unlock = tab === 'ready' && !list.length ? oneAway(dishes.shop) : [];
  const summary = [
    MEAL_LABEL[setup.meal],
    DIET_LABEL[setup.diet],
    setup.lowCarb ? 'Low-carb' : null,
    setup.time === Infinity ? 'no rush' : `up to ${setup.time} min`,
    `for ${people}`,
  ].filter(Boolean).join(' · ');

  return (
    <div className="door screen-in">
      <TopBar left="← Setup" onLeft={onBack} />

      <div className={styles.top}>
        <h1 className={styles.tape}>YOU CAN MAKE</h1>
        <div className={styles.summaryRow}>
          <p className={styles.summary}>{summary}</p>
          <button className={styles.adjust} onClick={() => setAdjusting(a => !a)} aria-expanded={adjusting}>
            {adjusting ? 'Done' : 'Change'}
          </button>
        </div>
        {adjusting && (
          <div className={styles.adjustPanel}>
            <SetupFields setup={setup} onChange={onSetup} clockMeal={clockMeal} clockTime={clockTime} people={people} onPeople={onPeople} compact />
          </div>
        )}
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
                  <span className={styles.name}>{dishName(m)}</span>
                  <span className={styles.meta}>{[`${m.recipe.time} min`, m.recipe.cuisine, ...labels(m)].filter(Boolean).join(' · ')}</span>
                  <Why m={m} />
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
              <p>Nothing you can make with only what's on the door, yet.</p>
              {unlock.length > 0 && (
                <>
                  <p className={styles.unlockLead}>You're one thing away. Have any of these?</p>
                  <ul className={styles.unlocks}>
                    {unlock.map(({ id, dishes: list }) => (
                      <li key={id}>
                        <button className={styles.unlock} onClick={() => onAdd(id)}>
                          <span className={styles.unlockName}>+ I have {byId[id].plural.toLowerCase()}</span>
                          <span className={styles.unlockFor}>
                            {list.length === 1 ? dishName(list[0]) : `${dishName(list[0])} and ${list.length - 1} more`}
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </>
              )}
              {dishes.shop.length > 0 && <button className={styles.emptyLink} onClick={() => onTab('shop')}>See all {dishes.shop.length} dishes that need a quick shop →</button>}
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
