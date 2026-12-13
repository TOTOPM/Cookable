import TopBar from './TopBar';
import Note from './Note';
import SetupFields from './SetupFields';
import styles from './Setup.module.css';

export default function Setup({ setup, onChange, clockMeal, clockTime, people, onPeople, onBack, onNext }) {
  return (
    <div className="door screen-in">
      <TopBar left="← Door" onLeft={onBack} right="Step 2 of 2" />
      <Note title="What are we making?" color="var(--note-blue)" tilt={1.5} />
      <SetupFields setup={setup} onChange={onChange} clockMeal={clockMeal} clockTime={clockTime} people={people} onPeople={onPeople} />
      <div className={styles.dock}>
        <button className={styles.next} onClick={onNext}>Show me what I can make</button>
      </div>
    </div>
  );
}
