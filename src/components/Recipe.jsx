import { useEffect, useRef, useState } from 'react';
import TopBar from './TopBar';
import Doodle from './Doodle';
import { labels, scale, formatAmount, nameFor, fitSteps, batchesFor, dishName } from '../utils/match';
import { byId, STAPLES } from '../data/ingredients';
import styles from './Recipe.module.css';

const MAX_PEOPLE = 6;
const STEP_COLORS = ['#E0452F', '#E8A300', '#2D7DD2', '#2F9A50', '#8E5BD0'];

function Line({ item, people, serves, tag }) {
  const s = scale(item, people, serves);
  return (
    <li className={styles.line}>
      <span className={styles.amount}>{formatAmount(s)}</span>
      <span className={styles.ing}>
        {nameFor(s)}
        {item.swapFor && <small className={styles.instead}>instead of {byId[item.swapFor].name.toLowerCase()}</small>}
      </span>
      {tag && <span className={styles[tag.kind]}>{tag.text}</span>}
    </li>
  );
}

// "Simmer 10 minutes" or "5–6 minutes" -> 10 / 6. The longest time a step mentions.
function minutesIn(text) {
  const all = [...text.matchAll(/(\d+)(?:[–-](\d+))?\s*minutes?/g)].map(m => Number(m[2] ?? m[1]));
  return all.length ? Math.max(...all) : null;
}

function useWakeLock(on) {
  useEffect(() => {
    if (!on || !('wakeLock' in navigator)) return undefined;
    let lock = null;
    const take = () => navigator.wakeLock.request('screen').then(l => { lock = l; }).catch(() => {});
    take();
    const again = () => document.visibilityState === 'visible' && take();
    document.addEventListener('visibilitychange', again);
    return () => { document.removeEventListener('visibilitychange', again); lock?.release().catch(() => {}); };
  }, [on]);
}

function Timer({ minutes, onDone }) {
  const [left, setLeft] = useState(minutes * 60);
  const done = useRef(false);
  useEffect(() => {
    const t = setInterval(() => setLeft(s => Math.max(0, s - 1)), 1000);
    return () => clearInterval(t);
  }, []);
  useEffect(() => {
    if (left === 0 && !done.current) {
      done.current = true;
      try { navigator.vibrate?.([300, 150, 300]); } catch { /* not on this device */ }
      onDone();
    }
  }, [left, onDone]);
  const m = Math.floor(left / 60);
  const s = String(left % 60).padStart(2, '0');
  return <span className={styles.timer} role="timer" aria-live="off">{m}:{s}</span>;
}

export default function Recipe({ match, people, onPeople, onBack }) {
  const { recipe, have, missing, extras } = match;
  const tags = [`${recipe.time} min`, recipe.serves ? `Makes ${recipe.serves}` : null, recipe.cuisine, ...labels(match)].filter(Boolean);
  const steps = fitSteps(match);

  const [cooking, setCooking] = useState(false);
  const [done, setDone] = useState(() => new Set());
  const [timers, setTimers] = useState({});
  const [rang, setRang] = useState(null);
  useWakeLock(cooking);

  const toggleStep = i => setDone(prev => {
    const next = new Set(prev);
    if (next.has(i)) next.delete(i);
    else next.add(i);
    return next;
  });

  return (
    <div className="door screen-in">
      <TopBar left="← Ideas" onLeft={onBack} />

      <article className={styles.card}>
        <span className={styles.pin} aria-hidden="true" />
        <div className={styles.head}>
          <div className={styles.titles}>
            <h1 className={styles.title}>{dishName(match)}</h1>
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

        {recipe.serves && (
          <p className={styles.batch}>
            {batchesFor(people, recipe.serves) > 1
              ? `Doubled to feed ${people}: makes ${batchesFor(people, recipe.serves) * recipe.serves} portions.`
              : `Makes ${recipe.serves} portions${people < recipe.serves ? `; leftovers keep ${recipe.keeps}` : ''}.`}
          </p>
        )}

        <h2 className={styles.h2}>Ingredients</h2>
        <ul className={styles.lines}>
          {have.map(i => <Line key={i.id} item={i} people={people} serves={recipe.serves} tag={{ kind: i.swapFor ? 'swap' : 'have', text: i.swapFor ? 'Swap' : 'On your door' }} />)}
          {missing.map(i => <Line key={i.id} item={i} people={people} serves={recipe.serves} tag={{ kind: 'buy', text: 'To buy' }} />)}
          {extras.map(i => <Line key={i.id} item={i} people={people} serves={recipe.serves} tag={{ kind: 'bonus', text: 'Bonus, you have it' }} />)}
        </ul>
        <p className={styles.staples}>Plus {STAPLES}.</p>

        <div className={styles.methodHead}>
          <h2 className={styles.h2}>Method</h2>
          <button className={cooking ? styles.cookOn : styles.cook} onClick={() => setCooking(c => !c)} aria-pressed={cooking}>
            {cooking ? 'Cooking mode on' : 'Start cooking'}
          </button>
        </div>
        {cooking && <p className={styles.cookHint}>Your screen stays on. Tap a step’s number when it’s done.</p>}
        {rang !== null && (
          <p className={styles.ding} role="alert">
            Step {rang + 1} timer is done.
            <button onClick={() => setRang(null)}>OK</button>
          </p>
        )}
        <ol className={styles.steps}>
          {steps.map((parts, i) => {
            const mins = minutesIn(recipe.steps[i]);
            const isDone = done.has(i);
            const body = parts.map((p, j) =>
              typeof p === 'string' ? p
                : p.optional ? <span key={j} className={styles.optional}>{p.text} <small>(optional)</small></span>
                  : <strong key={j} className={styles.swapped}>{p.text}</strong>);
            return (
              <li key={i} className={isDone ? styles.stepDone : ''}>
                {cooking ? (
                  <button className={styles.num} style={{ background: isDone ? 'var(--ink)' : STEP_COLORS[i % STEP_COLORS.length] }} onClick={() => toggleStep(i)} aria-pressed={isDone} aria-label={`Step ${i + 1} ${isDone ? 'done' : 'not done'}`}>
                    {isDone ? '✓' : i + 1}
                  </button>
                ) : (
                  <span className={styles.num} style={{ background: STEP_COLORS[i % STEP_COLORS.length] }}>{i + 1}</span>
                )}
                <div className={styles.stepBody}>
                  <p>{body}</p>
                  {cooking && mins && (
                    timers[i]
                      ? <Timer minutes={mins} onDone={() => setRang(i)} />
                      : <button className={styles.timerBtn} onClick={() => setTimers(t => ({ ...t, [i]: true }))}>Start {mins}-minute timer</button>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      </article>
      <div className={styles.foot}>
        <button className={styles.back} onClick={onBack}>Back to the other ideas</button>
      </div>
    </div>
  );
}
