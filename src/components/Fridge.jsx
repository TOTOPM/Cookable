import { useState } from 'react';
import TopBar from './TopBar';
import { CATEGORIES, ingredients, SAMPLE_FRIDGE, STAPLES } from '../data/ingredients';
import styles from './Fridge.module.css';

const MIN_ITEMS = 3;

export default function Fridge({ selected, onChange, onBack, onNext }) {
  const [query, setQuery] = useState('');
  const chosen = new Set(selected);
  const q = query.trim().toLowerCase();
  const visible = q ? ingredients.filter(i => i.name.toLowerCase().includes(q)) : ingredients;

  function toggle(id) {
    onChange(chosen.has(id) ? selected.filter(x => x !== id) : [...selected, id]);
  }

  return (
    <div className="shell screen-in">
      <TopBar left="← Back" onLeft={onBack} right={<span className={styles.step}>Step 1 of 2</span>} />

      <main className={styles.main}>
        <h1 className={styles.title}>What’s in your fridge?</h1>
        <p className={styles.sub}>Tap everything you have. We’ll assume you’ve got {STAPLES}.</p>

        <div className={styles.tools}>
          <label className={styles.search}>
            <span aria-hidden="true">🔍</span>
            <input
              type="search"
              placeholder="Search ingredients"
              value={query}
              onChange={e => setQuery(e.target.value)}
              aria-label="Search ingredients"
            />
          </label>
          {selected.length ? (
            <button className={styles.linkBtn} onClick={() => onChange([])}>Clear</button>
          ) : (
            <button className={styles.linkBtn} onClick={() => onChange(SAMPLE_FRIDGE)}>Try a sample fridge</button>
          )}
        </div>

        {CATEGORIES.map(cat => {
          const items = visible.filter(i => i.cat === cat.id);
          if (!items.length) return null;
          const count = items.filter(i => chosen.has(i.id)).length;
          return (
            <section key={cat.id} className={styles.group}>
              <h2 className={styles.groupTitle}>
                {cat.label}
                {count > 0 && <span className={styles.groupCount}>{count}</span>}
              </h2>
              <div className={styles.grid}>
                {items.map(item => {
                  const on = chosen.has(item.id);
                  return (
                    <button
                      key={item.id}
                      className={`${styles.chip} ${on ? styles.on : ''}`}
                      onClick={() => toggle(item.id)}
                      aria-pressed={on}
                    >
                      <span className={styles.emoji} aria-hidden="true">{item.emoji}</span>
                      <span className={styles.name}>{item.name}</span>
                      {on && <span className={styles.check} aria-hidden="true">✓</span>}
                    </button>
                  );
                })}
              </div>
            </section>
          );
        })}
        {!visible.length && <p className={styles.empty}>Nothing called “{query}” yet. Try another word.</p>}
      </main>

      <div className={styles.dock}>
        <div className={styles.dockInner}>
          <div className={styles.tray} aria-hidden="true">
            {selected.slice(-6).map(id => (
              <span key={id}>{ingredients.find(i => i.id === id).emoji}</span>
            ))}
          </div>
          <button className={styles.next} onClick={onNext} disabled={selected.length < MIN_ITEMS}>
            {selected.length < MIN_ITEMS
              ? `Pick at least ${MIN_ITEMS} items`
              : `Plan with ${selected.length} items →`}
          </button>
        </div>
      </div>
    </div>
  );
}
