import { useLayoutEffect, useMemo, useRef, useState } from 'react';
import Kitchen from './components/Kitchen';
import Setup from './components/Setup';
import Results, { PAGE } from './components/Results';
import Recipe from './components/Recipe';
import { BASICS } from './data/ingredients';
import { findDishes, mealForHour } from './utils/match';

const PEOPLE_KEY = 'cookable.people';

function savedPeople() {
  try {
    const n = Number(localStorage.getItem(PEOPLE_KEY));
    return n >= 1 && n <= 6 ? n : 1;
  } catch {
    return 1;
  }
}

export default function App() {
  const now = useMemo(() => new Date(), []);
  const clockMeal = mealForHour(now.getHours());
  const clockTime = now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }).toLowerCase();

  const [view, setView] = useState('kitchen');
  const [kitchen, setKitchen] = useState(BASICS);
  const [setup, setSetup] = useState({ meal: clockMeal, diet: 'any', lowCarb: false, time: 30 });
  const [tab, setTab] = useState('ready');
  const [shown, setShown] = useState(PAGE);
  const [open, setOpen] = useState(null);
  const [people, setPeople] = useState(savedPeople);
  const resultsScroll = useRef(0);

  const dishes = useMemo(() => findDishes(kitchen, setup), [kitchen, setup]);

  // New screens start at the top; coming back from a recipe returns to where you were.
  useLayoutEffect(() => {
    window.scrollTo(0, view === 'results' ? resultsScroll.current : 0);
  }, [view]);

  function showResults() {
    setTab(dishes.ready.length ? 'ready' : 'shop');
    setShown(PAGE);
    resultsScroll.current = 0;
    setView('results');
  }

  function openRecipe(match) {
    resultsScroll.current = window.scrollY;
    setOpen(match);
    setView('recipe');
  }

  function changePeople(n) {
    setPeople(n);
    try { localStorage.setItem(PEOPLE_KEY, String(n)); } catch { /* private mode: just don't remember */ }
  }

  if (view === 'setup') {
    return (
      <Setup
        setup={setup}
        onChange={setSetup}
        clockMeal={clockMeal}
        clockTime={clockTime}
        onBack={() => setView('kitchen')}
        onNext={showResults}
      />
    );
  }

  if (view === 'results') {
    return (
      <Results
        dishes={dishes}
        setup={setup}
        tab={tab}
        onTab={t => { setTab(t); setShown(PAGE); }}
        shown={shown}
        onMore={() => setShown(s => s + PAGE)}
        onOpen={openRecipe}
        onBack={() => setView('setup')}
      />
    );
  }

  if (view === 'recipe' && open) {
    return <Recipe match={open} people={people} onPeople={changePeople} onBack={() => setView('results')} />;
  }

  return <Kitchen selected={kitchen} onChange={setKitchen} onNext={() => setView('setup')} />;
}
