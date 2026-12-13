import TopBar from './TopBar';
import Note from './Note';
import Magnet from './Magnet';
import styles from './Setup.module.css';

const MEALS = [
  { id: 'breakfast', label: 'Breakfast', color: '#FFE08A' },
  { id: 'brunch', label: 'Brunch', color: '#FFC9A8' },
  { id: 'lunch', label: 'Lunch', color: '#B5E08C' },
  { id: 'dinner', label: 'Dinner', color: '#C4D4F4' },
];
const TIMES = [
  { value: 15, label: '15 min' },
  { value: 30, label: '30 min' },
  { value: 45, label: '45 min' },
  { value: Infinity, label: '1 hr+' },
];
const MEAL_WORD = { breakfast: 'breakfast', brunch: 'brunch', lunch: 'lunch', dinner: 'dinner' };

export default function Setup({ setup, onChange, clockMeal, clockTime, onBack, onNext }) {
  const { meal, diet, lowCarb, time } = setup;
  const set = patch => onChange({ ...setup, ...patch });
  const noRestrictions = diet === 'any' && !lowCarb;

  return (
    <div className="door screen-in">
      <TopBar left="← Door" onLeft={onBack} right="Step 2 of 2" />
      <Note title="What are we making?" color="var(--note-blue)" tilt={1.5} />

      <section className={styles.group}>
        <div className={styles.head}>
          <h2 className={styles.label}>Meal</h2>
          {meal === clockMeal && <span className={styles.aside}>It's {clockTime}, so {MEAL_WORD[clockMeal]}</span>}
        </div>
        <div className={styles.row}>
          {MEALS.map(m => (
            <Magnet key={m.id} size="sm" on={meal === m.id} color={m.color} label={m.label} onClick={() => set({ meal: m.id })} />
          ))}
        </div>
      </section>

      <section className={styles.group}>
        <h2 className={styles.label}>Anything you don't eat?</h2>
        <div className={styles.row}>
          <Magnet on={noRestrictions} color="#DCE6F2" label="No restrictions" onClick={() => set({ diet: 'any', lowCarb: false })} />
          <Magnet on={diet === 'vegetarian'} color="#B5E08C" label="Vegetarian" onClick={() => set({ diet: diet === 'vegetarian' ? 'any' : 'vegetarian' })} />
          <Magnet on={diet === 'vegan'} color="#8CCF8F" label="Vegan" onClick={() => set({ diet: diet === 'vegan' ? 'any' : 'vegan' })} />
          <Magnet on={lowCarb} color="#FFC9A8" label="Low-carb" onClick={() => set({ lowCarb: !lowCarb })} />
        </div>
      </section>

      <section className={styles.group}>
        <h2 className={styles.label}>How much time have you got?</h2>
        <div className={styles.row}>
          {TIMES.map(t => (
            <Magnet key={t.label} size="sm" on={time === t.value} color="#FFE680" label={t.label} onClick={() => set({ time: t.value })} />
          ))}
        </div>
      </section>

      <div className={styles.dock}>
        <button className={styles.next} onClick={onNext}>Show me what I can make</button>
      </div>
    </div>
  );
}
