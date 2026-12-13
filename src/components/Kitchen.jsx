import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Logo } from './TopBar';
import Note from './Note';
import Magnet from './Magnet';
import { CATEGORIES, ingredients, byId, STAPLES, BASICS, SAMPLE_FRIDGE } from '../data/ingredients';
import { isCovered, matchesSearch } from '../utils/match';
import styles from './Kitchen.module.css';

const MIN_ITEMS = 2;
const UNDO_MS = 5000;
const sameAs = (a, b) => a.length === b.length && a.every(x => b.includes(x));

export default function Kitchen({ selected, onChange, onNext }) {
  const [query, setQuery] = useState('');
  const onDoor = new Set(selected);
  const q = query.trim().toLowerCase();
  const tray = ingredients.filter(i => isCovered(i.id) && !onDoor.has(i.id) && matchesSearch(i, q));

  // Once the door scrolls out of sight, a slim strip of its magnets floats at the top of the
  // screen, so you still see each one land while you browse the tray. The strip floats over
  // the page instead of changing its height, so the page never jumps under your finger.
  const doorEnd = useRef(null);
  const [strip, setStrip] = useState(false);
  useEffect(() => {
    const el = doorEnd.current;
    if (!el || !('IntersectionObserver' in window)) return undefined;
    const watch = new IntersectionObserver(([e]) => setStrip(!e.isIntersecting && e.boundingClientRect.top < 0));
    watch.observe(el);
    return () => watch.disconnect();
  }, []);

  // When a magnet goes on, scroll the strip to it, so you see it land.
  const stripRef = useRef(null);
  const count = useRef(selected.length);
  useEffect(() => {
    const row = stripRef.current;
    if (row && selected.length > count.current) row.scrollTo({ left: row.scrollWidth, behavior: 'smooth' });
    count.current = selected.length;
  }, [selected.length]);

  // The tray is an accordion: one category opens at a time, and only because you tapped it.
  // When opening one closes another above it, the page is shifted back so the category you
  // tapped stays exactly where it was under your finger.
  const [openCat, setOpenCat] = useState(null);
  const heads = useRef({});
  const anchor = useRef(null);
  function toggle(catId) {
    const el = heads.current[catId];
    anchor.current = el ? { el, top: el.getBoundingClientRect().top } : null;
    setOpenCat(open => (open === catId ? null : catId));
  }
  useLayoutEffect(() => {
    const a = anchor.current;
    if (a) window.scrollBy(0, a.el.getBoundingClientRect().top - a.top);
    anchor.current = null;
  }, [openCat]);

  // Every way of taking magnets off can be undone for a few seconds.
  const [undo, setUndo] = useState(null);
  useEffect(() => {
    if (!undo) return undefined;
    const t = setTimeout(() => setUndo(null), UNDO_MS);
    return () => clearTimeout(t);
  }, [undo]);
  function change(next, message) {
    if (message) setUndo({ prev: selected, message });
    onChange(next);
  }

  const add = id => change([...selected, id]);
  const remove = id => change(selected.filter(x => x !== id), `Took off ${byId[id].name.toLowerCase()}`);

  const cta = useRef(null);

  return (
    <div className={`${styles.wall} screen-in`}>
      <button className={styles.skip} onClick={() => cta.current?.focus()}>Skip to “What can I make?”</button>

      {/* The freezer scrolls away; the main door sticks to the top of the screen, so the magnets
          you tap in the tray are always seen landing on it. */}
      <div className={styles.freezer}>
        <span className={styles.handle} aria-hidden="true" />
        <div className={styles.badge}><Logo size={22} /><span className={styles.step}>Step 1 of 2</span></div>
        <Note title="What's in the kitchen?">Tap everything you have in the tray below. We've already stuck on the basics.</Note>
        {!sameAs(selected, SAMPLE_FRIDGE) && (
          <button className={styles.sample} onClick={() => change(SAMPLE_FRIDGE, 'Filled a stocked fridge')}>
            Just looking around? <span>Try a stocked fridge →</span>
          </button>
        )}
      </div>
      <div className={styles.main}>
        <span className={styles.handle} aria-hidden="true" />
        <section className={styles.doorArea} aria-label="On your fridge door">
          {selected.length ? (
            selected.map(id => (
              <Magnet key={id} on color={byId[id].color} label={byId[id].name} onClick={() => remove(id)} />
            ))
          ) : (
            <p className={styles.empty}>The door's empty. Tap magnets in the tray below.</p>
          )}
        </section>
        {selected.length > 0 && <p className={styles.hint}>Tap a magnet to take it off.</p>}
      </div>
      <div ref={doorEnd} aria-hidden="true" />
      {strip && (
        <div className={styles.strip} aria-hidden="true">
          <span className={styles.stripLabel}>On the door</span>
          <div ref={stripRef} className={styles.stripRow}>
            {selected.map(id => (
              <span key={id} className={styles.stripMagnet} style={{ background: byId[id].color }}>{byId[id].name}</span>
            ))}
          </div>
        </div>
      )}

      <section className={styles.tray} aria-label="Magnet tray">
        <div className={styles.trayHead}>
          <h2 className={styles.trayTitle}>Magnet tray</h2>
          <div className={styles.trayActions}>
            {!sameAs(selected, BASICS) && <button className={styles.clear} onClick={() => change(BASICS, 'Back to the basics')}>Back to basics</button>}
            {selected.length > 0 && <button className={styles.clear} onClick={() => change([], 'Cleared the door')}>Clear</button>}
          </div>
        </div>
        <p className={styles.trayHint}>Tap a magnet to stick it on the door.</p>
        <label className={styles.search}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" /></svg>
          <input type="search" value={query} onChange={e => setQuery(e.target.value)} placeholder="Find an ingredient" aria-label="Find an ingredient" />
        </label>
        {CATEGORIES.map(cat => {
          const all = tray.filter(i => i.cat === cat.id);
          if (!all.length) return null;
          const more = all.filter(i => !i.tray);
          const open = openCat === cat.id;
          // While searching, every match shows; otherwise the tray items, plus the rest when open.
          const shown = q || open ? all : all.filter(i => i.tray);
          return (
            <div key={cat.id} className={styles.group}>
              <h3 className={styles.groupTitle} ref={el => { heads.current[cat.id] = el; }}>{cat.label}</h3>
              <div className={styles.magnets} id={`tray-${cat.id}`}>
                {shown.map(i => <Magnet key={i.id} on={false} label={i.name} size="sm" onClick={() => add(i.id)} />)}
                {!q && more.length > 0 && !open && (
                  <button className={styles.more} onClick={() => toggle(cat.id)} aria-expanded="false" aria-controls={`tray-${cat.id}`}>
                    Show more
                  </button>
                )}
              </div>
              {!q && open && (
                <button className={styles.less} onClick={() => toggle(cat.id)} aria-expanded="true" aria-controls={`tray-${cat.id}`}>
                  Show less
                </button>
              )}
            </div>
          );
        })}
        {!tray.length && <p className={styles.none}>{q ? `No “${query}” in the tray.` : 'Everything is on the door!'}</p>}
        <p className={styles.staples}>We assume you have {STAPLES}.</p>
      </section>

      <div className={styles.dock}>
        {undo && (
          <div className={styles.toast} role="status">
            <span>{undo.message}</span>
            <button onClick={() => { onChange(undo.prev); setUndo(null); }}>Undo</button>
          </div>
        )}
        <div className={styles.dockRow}>
          <span className={styles.count}>{selected.length} on the door</span>
          <button ref={cta} className={styles.next} onClick={onNext} disabled={selected.length < MIN_ITEMS}>
            {selected.length < MIN_ITEMS ? `Stick on ${MIN_ITEMS - selected.length} more` : 'What can I make?'}
          </button>
        </div>
      </div>
    </div>
  );
}
