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

// Confetti pieces for the finish card, in the magnet colors. Fixed, so it looks the same every time.
const CONFETTI = Array.from({ length: 28 }, (_, i) => ({
  left: (i * 37) % 100,
  delay: (i % 7) * 0.12,
  turn: (i % 2 ? 1 : -1) * (180 + (i % 5) * 70),
  color: ['#E0452F', '#E8A300', '#2D7DD2', '#2F9A50', '#8E5BD0', '#FF8A75'][i % 6],
  wide: i % 3 === 0,
}));

// Shown when the last step is ticked off.
function Finished({ name, doodle, onClose, onBack }) {
  const closeRef = useRef(null);
  const dialogRef = useRef(null);
  // The parent re-renders every second while a timer runs; keep the latest onClose without
  // re-running the effect, which would pull focus back to the button each time.
  const close = useRef(onClose);
  useEffect(() => { close.current = onClose; });
  useEffect(() => {
    const before = document.activeElement;
    closeRef.current?.focus();
    // Escape closes; Tab and Shift+Tab stay inside the card while it's open.
    const key = e => {
      if (e.key === 'Escape') close.current();
      if (e.key !== 'Tab') return;
      const buttons = [...dialogRef.current.querySelectorAll('button')];
      const at = buttons.indexOf(document.activeElement);
      const next = e.shiftKey ? (at <= 0 ? buttons.length - 1 : at - 1) : (at === buttons.length - 1 ? 0 : at + 1);
      e.preventDefault();
      buttons[next].focus();
    };
    document.addEventListener('keydown', key);
    return () => {
      document.removeEventListener('keydown', key);
      before?.focus?.(); // back to the step you ticked last
    };
  }, []);
  return (
    <div className={styles.finishBack} onClick={onClose}>
      <div className={styles.confetti} aria-hidden="true">
        {CONFETTI.map((c, i) => (
          <span key={i} style={{ left: `${c.left}%`, background: c.color, animationDelay: `${c.delay}s`, '--turn': `${c.turn}deg`, width: c.wide ? 14 : 8 }} />
        ))}
      </div>
      <div ref={dialogRef} className={styles.finish} role="dialog" aria-modal="true" aria-labelledby="finish-title" onClick={e => e.stopPropagation()}>
        <span className={styles.finishPin} aria-hidden="true" />
        <span className={styles.finishDoodle}><Doodle kind={doodle} size={110} /></span>
        <h2 id="finish-title" className={styles.finishTitle}>You did it!</h2>
        <p className={styles.finishText}>{name} is ready. Enjoy every bite.</p>
        <button className={styles.finishMain} onClick={onBack}>Find something else to cook</button>
        <button ref={closeRef} className={styles.finishClose} onClick={onClose}>Back to the recipe</button>
      </div>
    </div>
  );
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
  const [finished, setFinished] = useState(false);
  useWakeLock(cooking);

  // Ticking off the last step (whichever it is) opens the finish card; unticking never does.
  const toggleStep = i => {
    const next = new Set(done);
    if (next.has(i)) next.delete(i);
    else next.add(i);
    setDone(next);
    if (!done.has(i) && next.size === steps.length) setFinished(true);
  };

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
        <p className={styles.cookHint}>
          {cooking ? 'Your screen stays on while you cook. ' : ''}Tick each step off as you go
          {done.size > 0 && <span className={styles.progress}> · {done.size} of {steps.length} done</span>}
        </p>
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
              <li key={i} className={isDone ? styles.stepDone : styles.step}>
                <label className={styles.stepCheck}>
                  <input type="checkbox" className={styles.checkInput} checked={isDone} onChange={() => toggleStep(i)} />
                  <span className={styles.box} aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="22" height="22"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
                  </span>
                  <span className={styles.stepText}>
                    <span className={styles.stepNo} style={{ color: STEP_COLORS[i % STEP_COLORS.length] }}>Step {i + 1}</span>
                    <span className={styles.stepWords}>{body}</span>
                  </span>
                </label>
                <div className={styles.stepExtra}>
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
      {finished && <Finished name={dishName(match)} doodle={recipe.doodle} onClose={() => setFinished(false)} onBack={onBack} />}
    </div>
  );
}
