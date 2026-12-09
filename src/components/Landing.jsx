import { Logo } from './TopBar';
import { byId } from '../data/ingredients';
import { recipes } from '../data/recipes';
import styles from './Landing.module.css';

// The hero visual: a fridge shelf where the ingredients a recipe needs light up,
// then "become" tonight's dinner. Purely decorative, so it is hidden from screen readers.
const SHELF = ['eggs', 'spinach', 'tomato', 'chicken', 'onion', 'cheese', 'pepper', 'lemon', 'garlic'];
const USED = ['eggs', 'tomato', 'onion', 'pepper', 'garlic'];

export default function Landing({ onStart }) {
  return (
    <div className={`shell ${styles.page}`}>
      <nav className={styles.nav}><Logo /></nav>

      <main className={styles.main}>
        <div className={styles.hero}>
          <span className={styles.badge}>AI meal planner</span>
          <h1 className={styles.headline}>Cook what<br />you’ve got.</h1>
          <p className={styles.sub}>
            Tell Cookable what’s in your fridge. It plans your week of dinners around it,
            using what spoils first, with the shortest shopping list possible.
          </p>
          <button className={styles.cta} onClick={onStart}>Open the fridge →</button>
          <p className={styles.fine}>No sign-up. Takes about a minute.</p>
        </div>

        <div className={styles.visual} aria-hidden="true">
          <div className={styles.shelf}>
            {SHELF.map((id, i) => {
              const order = USED.indexOf(id);
              const used = order !== -1;
              return (
                <span
                  key={id}
                  className={`${styles.item} ${used ? styles.used : ''}`}
                  style={{ '--i': i, '--o': order }}
                >
                  {byId[id].emoji}
                </span>
              );
            })}
          </div>
          <div className={styles.arrow} />
          <div className={styles.tonight}>
            <span className={styles.tonightEmoji}>🍳</span>
            <div>
              <small>Tonight</small>
              <strong>Shakshuka</strong>
              <span>25 min · uses 5 things you have</span>
            </div>
          </div>
        </div>

        <div className={styles.stats}>
          <div><strong>{recipes.length}</strong><span>recipes</span></div>
          <div><strong>{Object.keys(byId).length}</strong><span>ingredients</span></div>
          <div><strong>0</strong><span>sad spinach</span></div>
        </div>

        <ol className={styles.steps}>
          <li>
            <span className={styles.stepNum}>01</span>
            <h3>Tap what’s in your fridge</h3>
            <p>Or load a sample fridge to see it work in two taps.</p>
          </li>
          <li>
            <span className={styles.stepNum}>02</span>
            <h3>Four quick questions</h3>
            <p>Diet, time per meal, how many nights, how you feel about shopping.</p>
          </li>
          <li>
            <span className={styles.stepNum}>03</span>
            <h3>Your week, planned</h3>
            <p>Dinners ordered by what spoils first, a recipe for each, and one short shopping list.</p>
          </li>
        </ol>
      </main>

      <footer className={styles.footer}>© 2026 Cookable · Less waste, better dinners</footer>
    </div>
  );
}
