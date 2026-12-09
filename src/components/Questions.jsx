import { useState } from 'react';
import TopBar from './TopBar';
import { questions } from '../data/questions';
import styles from './Questions.module.css';

export default function Questions({ initial, onBack, onComplete }) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState(initial ?? {});
  const [anim, setAnim] = useState('enter');
  const current = questions[step];

  function go(next, dir) {
    setAnim(dir === 'forward' ? 'exitLeft' : 'exitRight');
    setTimeout(() => {
      setStep(next);
      setAnim(dir === 'forward' ? 'enterRight' : 'enterLeft');
    }, 160);
  }

  function answer(value) {
    const next = { ...answers, [current.id]: value };
    setAnswers(next);
    if (step < questions.length - 1) go(step + 1, 'forward');
    else setTimeout(() => onComplete(next), 180); // let the tap register visually
  }

  return (
    <div className="shell screen-in">
      <TopBar
        left="← Back"
        onLeft={() => (step === 0 ? onBack() : go(step - 1, 'back'))}
        right={<span className={styles.count}>{step + 1} / {questions.length}</span>}
      />

      <div className={styles.progress} aria-hidden="true">
        <div className={styles.progressFill} style={{ width: `${((step + 1) / questions.length) * 100}%` }} />
      </div>

      <main className={styles.main}>
        <div className={`${styles.card} ${styles[anim]}`} key={step}>
          <div className={styles.bubble}>
            <span className={styles.avatar} aria-hidden="true">m</span>
            <h1 className={styles.question}>{current.question}</h1>
          </div>
          <div className={styles.options}>
            {current.options.map(opt => {
              const on = answers[current.id] === opt.value;
              return (
                <button key={opt.value} className={`${styles.option} ${on ? styles.on : ''}`} onClick={() => answer(opt.value)}>
                  <span className={styles.optEmoji} aria-hidden="true">{opt.emoji}</span>
                  <span>{opt.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </main>
    </div>
  );
}
