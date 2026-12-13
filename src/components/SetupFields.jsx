import Magnet from './Magnet';
import styles from './Setup.module.css';

const MEALS = [
  { id: 'breakfast', label: 'Breakfast', color: '#FFE08A' },
  { id: 'brunch', label: 'Brunch', color: '#FFC9A8' },
  { id: 'lunch', label: 'Lunch', color: '#B5E08C' },
  { id: 'dinner', label: 'Dinner', color: '#C4D4F4' },
];
// Matched to the recipes: most take 10–30 minutes, a few are slow weekend dishes.
const TIMES = [
  { value: 10, label: '10 min' },
  { value: 20, label: '20 min' },
  { value: 30, label: '30 min' },
  { value: Infinity, label: 'No rush' },
];

// Meal, restrictions and time: on the setup screen, and again on the results to tweak in place.
export default function SetupFields({ setup, onChange, clockMeal, clockTime, people, onPeople, compact = false }) {
  const { meal, diet, lowCarb, time } = setup;
  const set = patch => onChange({ ...setup, ...patch });
  const noRestrictions = diet === 'any' && !lowCarb;
  const size = compact ? 'sm' : undefined;

  return (
    <>
      <section className={compact ? styles.groupCompact : styles.group}>
        <div className={styles.head}>
          <h2 className={styles.label}>Meal</h2>
          {meal === clockMeal && !compact && <span className={styles.aside}>It's {clockTime}, so {clockMeal}</span>}
        </div>
        <div className={styles.row}>
          {MEALS.map(m => (
            <Magnet key={m.id} size="sm" on={meal === m.id} color={m.color} label={m.label} onClick={() => set({ meal: m.id })} />
          ))}
        </div>
      </section>

      <section className={compact ? styles.groupCompact : styles.group}>
        <h2 className={styles.label}>Anything you don't eat?</h2>
        <div className={styles.row}>
          <Magnet size={size} on={noRestrictions} color="#DCE6F2" label="No restrictions" onClick={() => set({ diet: 'any', lowCarb: false })} />
          <Magnet size={size} on={diet === 'vegetarian'} color="#B5E08C" label="Vegetarian" onClick={() => set({ diet: diet === 'vegetarian' ? 'any' : 'vegetarian' })} />
          <Magnet size={size} on={diet === 'vegan'} color="#8CCF8F" label="Vegan" onClick={() => set({ diet: diet === 'vegan' ? 'any' : 'vegan' })} />
          <Magnet size={size} on={lowCarb} color="#FFC9A8" label="Low-carb" onClick={() => set({ lowCarb: !lowCarb })} />
        </div>
      </section>

      <section className={compact ? styles.groupCompact : styles.group}>
        <h2 className={styles.label}>How many are eating?</h2>
        <div className={styles.row}>
          {[1, 2, 3, 4, 5, 6].map(n => (
            <Magnet key={n} size="sm" on={people === n} color="#F9CDB5" label={String(n)} onClick={() => onPeople(n)} />
          ))}
        </div>
      </section>

      <section className={compact ? styles.groupCompact : styles.group}>
        <h2 className={styles.label}>How much time have you got?</h2>
        <div className={styles.row}>
          {TIMES.map(t => (
            <Magnet key={t.label} size="sm" on={time === t.value} color="#FFE680" label={t.label} onClick={() => set({ time: t.value })} />
          ))}
        </div>
      </section>
    </>
  );
}
