import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Logo } from './TopBar';
import Note from './Note';
import Magnet from './Magnet';
import { CATEGORIES, ingredients, byId, STAPLES } from '../data/ingredients';
import { isCovered, matchesSearch } from '../utils/match';
import styles from './Kitchen.module.css';

const MIN_ITEMS = 2;

export default function Kitchen({ selected, onChange, onNext }) {
  const [query, setQuery] = useState('');
  const onDoor = new Set(selected);
  const q = query.trim().toLowerCase();
  const tray = ingredients.filter(i => isCovered(i.id) && !onDoor.has(i.id) && matchesSearch(i, q));

  // When a magnet goes on, scroll the door to it, so you see it land even on a crowded door.
  const doorRef = useRef(null);
  const count = useRef(selected.length);
  useEffect(() => {
    const door = doorRef.current;
    if (door && selected.length > count.current) door.scrollTo({ top: door.scrollHeight, behavior: 'smooth' });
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

  const add = id => onChange([...selected, id]);
  const remove = id => onChange(selected.filter(x => x !== id));

  return (
    <div className={`${styles.wall} screen-in`}>
      {/* The freezer scrolls away; the main door sticks to the top of the screen, so the magnets
          you tap in the tray are always seen landing on it. */}
      <div className={styles.freezer}>
        <span className={styles.handle} aria-hidden="true" />
        <div className={styles.badge}><Logo size={22} /><span className={styles.step}>Step 1 of 2</span></div>
        <Note title="What's in the kitchen?">Tap everything you have in the tray below. We've already stuck on the basics.</Note>
      </div>
      <div className={styles.main}>
        <span className={styles.handle} aria-hidden="true" />
        <section ref={doorRef} className={styles.doorArea} aria-label="On your fridge door" aria-live="polite">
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

      <section className={styles.tray} aria-label="Magnet tray">
        <div className={styles.trayHead}>
          <h2 className={styles.trayTitle}>Magnet tray</h2>
          {selected.length > 0 && <button className={styles.clear} onClick={() => onChange([])}>Clear the door</button>}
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
        <span className={styles.count}>{selected.length} on the door</span>
        <button className={styles.next} onClick={onNext} disabled={selected.length < MIN_ITEMS}>
          {selected.length < MIN_ITEMS ? `Stick on ${MIN_ITEMS - selected.length} more` : 'What can I make?'}
        </button>
      </div>
    </div>
  );
}
