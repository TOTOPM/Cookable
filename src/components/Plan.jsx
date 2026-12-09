import { useState } from 'react';
import TopBar from './TopBar';
import { CATEGORIES } from '../data/ingredients';
import styles from './Plan.module.css';

const DIET_LABEL = { any: 'No restrictions', pescatarian: 'Pescatarian', vegetarian: 'Vegetarian', vegan: 'Vegan' };

export default function Plan({ plan, prefs, tab, onTab, onOpen, onSwap, onEditFridge, onRestart }) {
  const { days, shopping, stats } = plan;

  return (
    <div className="shell screen-in">
      <TopBar left="← Fridge" onLeft={onEditFridge} right={<button className={styles.restart} onClick={onRestart}>Start over</button>} />

      <main className={styles.main}>
        <p className={styles.kicker}>{DIET_LABEL[prefs.diet]} · {days.length} dinners</p>
        <h1 className={styles.title}>Your week, sorted.</h1>

        <div className={styles.stats}>
          <Stat value={`${stats.usedPct}%`} label="of your fridge used" accent />
          <Stat value={shopping.length} label={shopping.length === 1 ? 'thing to buy' : 'things to buy'} />
          <Stat value={`${stats.avgTime}m`} label="avg. cook time" />
        </div>

        {stats.rescued.length > 0 && (
          <p className={styles.rescued}>
            <span aria-hidden="true">{stats.rescued.slice(0, 3).map(i => i.emoji).join(' ')}</span>{' '}
            Your {listNames(stats.rescued.slice(0, 3))} get used before they go off.
          </p>
        )}

        <div className={styles.tabs} role="tablist">
          <button role="tab" aria-selected={tab === 'week'} className={tab === 'week' ? styles.tabOn : ''} onClick={() => onTab('week')}>
            This week
          </button>
          <button role="tab" aria-selected={tab === 'shop'} className={tab === 'shop' ? styles.tabOn : ''} onClick={() => onTab('shop')}>
            Shopping list{shopping.length > 0 && <span className={styles.badge}>{shopping.length}</span>}
          </button>
        </div>

        {tab === 'week' ? (
          <Week days={days} stats={stats} onOpen={onOpen} onSwap={onSwap} />
        ) : (
          <Shopping items={shopping} />
        )}
      </main>
    </div>
  );
}

function Stat({ value, label, accent }) {
  return (
    <div className={`${styles.stat} ${accent ? styles.statAccent : ''}`}>
      <strong>{value}</strong>
      <span>{label}</span>
    </div>
  );
}

function Week({ days, stats, onOpen, onSwap }) {
  return (
    <>
      <ol className={styles.nights}>
        {days.map((d, i) => (
          <li key={d.day} className={styles.night} style={{ '--i': i }}>
            <button className={styles.nightMain} onClick={() => onOpen(i)} aria-label={`${d.day}: ${d.recipe.name}. Open recipe`}>
              <span className={styles.day}>{d.day}</span>
              <span className={styles.dish} key={d.recipe.id}>
                <span className={styles.dishEmoji} style={{ background: d.recipe.tint }} aria-hidden="true">{d.recipe.emoji}</span>
                <span className={styles.dishText}>
                  <strong>{d.recipe.name}</strong>
                  <span>{d.recipe.time} min · {d.uses.length} from your fridge</span>
                  {d.missing.length ? (
                    <em className={styles.buy}>+{d.missing.length} to buy</em>
                  ) : (
                    <em className={styles.ready}>Nothing to buy</em>
                  )}
                </span>
              </span>
            </button>
            <button className={styles.swap} onClick={() => onSwap(i)} aria-label={`Swap ${d.day}'s dinner`} title="Swap this dinner">
              <span aria-hidden="true">↻</span>
            </button>
          </li>
        ))}
      </ol>
      {stats.unused.length > 0 && (
        <p className={styles.unused}>
          Not used this week: {listNames(stats.unused)}. Tap ↻ on a night to try a dinner that might use them.
        </p>
      )}
    </>
  );
}

function Shopping({ items }) {
  const [got, setGot] = useState(() => new Set());
  const [copied, setCopied] = useState(false);

  if (!items.length) {
    return (
      <div className={styles.emptyShop}>
        <span aria-hidden="true">🛋️</span>
        <h2>No shopping this week</h2>
        <p>Every dinner comes straight out of your fridge.</p>
      </div>
    );
  }

  function toggle(id) {
    setGot(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  async function copy() {
    const text = items.map(i => `- ${i.name}`).join('\n');
    try {
      await navigator.clipboard.writeText(`Cookable shopping list\n${text}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard can be blocked inside an iframe; the list is still on screen.
    }
  }

  return (
    <div className={styles.shop}>
      {CATEGORIES.map(cat => {
        const list = items.filter(i => i.cat === cat.id);
        if (!list.length) return null;
        return (
          <section key={cat.id}>
            <h2 className={styles.shopCat}>{cat.label}</h2>
            <ul className={styles.shopList}>
              {list.map(item => (
                <li key={item.id}>
                  <label className={got.has(item.id) ? styles.got : ''}>
                    <input type="checkbox" checked={got.has(item.id)} onChange={() => toggle(item.id)} />
                    <span className={styles.shopEmoji} aria-hidden="true">{item.emoji}</span>
                    <span className={styles.shopText}>
                      <strong>{item.name}</strong>
                      <span>for {item.forRecipes.join(', ')}</span>
                    </span>
                  </label>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
      <button className={styles.copy} onClick={copy}>{copied ? 'Copied ✓' : 'Copy list'}</button>
    </div>
  );
}

function listNames(items) {
  const names = items.map(i => i.name.toLowerCase());
  if (names.length <= 1) return names.join('');
  return `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}`;
}
