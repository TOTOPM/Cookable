import { useEffect, useState } from 'react';
import Landing from './components/Landing';
import Fridge from './components/Fridge';
import Questions from './components/Questions';
import Thinking from './components/Thinking';
import Plan from './components/Plan';
import Recipe from './components/Recipe';
import { buildPlan, swapNight } from './utils/planner';

export default function App() {
  const [view, setView] = useState('landing');
  const [fridge, setFridge] = useState([]);
  const [prefs, setPrefs] = useState({});
  const [plan, setPlan] = useState(null);
  const [openNight, setOpenNight] = useState(null);
  const [tab, setTab] = useState('week');

  // Every screen starts at the top, like a new page would.
  useEffect(() => { window.scrollTo(0, 0); }, [view]);

  function handlePrefs(answers) {
    setPrefs(answers);
    setPlan(buildPlan(fridge, answers));
    setTab('week');
    setView('thinking');
  }

  function swap(index) {
    setPlan(p => swapNight(fridge, prefs, p, index));
  }

  function restart() {
    setFridge([]);
    setPrefs({});
    setPlan(null);
    setView('landing');
  }

  if (view === 'landing') return <Landing onStart={() => setView('fridge')} />;

  if (view === 'fridge') {
    return (
      <Fridge
        selected={fridge}
        onChange={setFridge}
        onBack={() => setView('landing')}
        onNext={() => setView('questions')}
      />
    );
  }

  if (view === 'questions') {
    return <Questions initial={prefs} onBack={() => setView('fridge')} onComplete={handlePrefs} />;
  }

  if (view === 'thinking') {
    return <Thinking fridgeSize={fridge.length} plan={plan} prefs={prefs} onDone={() => setView('plan')} />;
  }

  if (view === 'recipe' && openNight !== null) {
    return <Recipe night={plan.days[openNight]} onBack={() => setView('plan')} />;
  }

  return (
    <Plan
      plan={plan}
      prefs={prefs}
      tab={tab}
      onTab={setTab}
      onOpen={i => { setOpenNight(i); setView('recipe'); }}
      onSwap={swap}
      onEditFridge={() => setView('fridge')}
      onRestart={restart}
    />
  );
}
