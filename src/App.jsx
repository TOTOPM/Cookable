import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import Kitchen from './components/Kitchen';
import Setup from './components/Setup';
import Results, { PAGE } from './components/Results';
import Recipe from './components/Recipe';
import { BASICS, byId } from './data/ingredients';
import { findDishes, matchRecipe, mealForHour } from './utils/match';

const PEOPLE_KEY = 'cookable.people';
const DOOR_KEY = 'cookable.door';
const SETUP_KEY = 'cookable.setup';

// Storage can be missing or refuse (private mode, a sandboxed frame): the app still works.
function load(store, key, fallback) {
  try {
    const raw = store().getItem(key);
    return raw == null ? fallback : JSON.parse(raw);
  } catch {
    return fallback;
  }
}
function save(store, key, value) {
  try { store().setItem(key, JSON.stringify(value)); } catch { /* not remembered, that's all */ }
}
const local = () => window.localStorage;
const session = () => window.sessionStorage;

// Each screen has its own address (#kitchen, #setup, #results, #recipe-shakshuka), so the
// phone's back gesture steps back through the app and a refresh stays where you were.
function routeFrom(hash) {
  const h = hash.replace(/^#/, '');
  if (h.startsWith('recipe-')) return { view: 'recipe', recipeId: h.slice(7) };
  if (h === 'setup' || h === 'results') return { view: h };
  return { view: 'kitchen' };
}

export default function App() {
  const now = useMemo(() => new Date(), []);
  const clockMeal = mealForHour(now.getHours());
  const clockTime = now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }).toLowerCase();

  const [route, setRoute] = useState(() => routeFrom(window.location.hash));
  const [kitchen, setKitchen] = useState(() => {
    const saved = load(local, DOOR_KEY, null);
    return Array.isArray(saved) ? saved.filter(id => byId[id]) : BASICS;
  });
  const [setup, setSetup] = useState(() => {
    const saved = load(session, SETUP_KEY, null);
    const base = { meal: clockMeal, diet: 'any', lowCarb: false, time: 30 };
    return saved ? { ...base, ...saved, time: saved.time === 'any' ? Infinity : saved.time } : base;
  });
  const [tab, setTab] = useState(null);
  const [shown, setShown] = useState(PAGE);
  const [people, setPeople] = useState(() => {
    const n = Number(load(local, PEOPLE_KEY, 1));
    return n >= 1 && n <= 6 ? n : 1;
  });
  const resultsScroll = useRef(0);

  useEffect(() => save(local, DOOR_KEY, kitchen), [kitchen]);
  useEffect(() => save(session, SETUP_KEY, { ...setup, time: setup.time === Infinity ? 'any' : setup.time }), [setup]);

  useEffect(() => {
    if (!window.history.state) window.history.replaceState({ depth: 0 }, '');
    const onPop = () => setRoute(routeFrom(window.location.hash));
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  function go(hash) {
    const depth = (window.history.state?.depth ?? 0) + 1;
    window.history.pushState({ depth }, '', `#${hash}`);
    setRoute(routeFrom(hash));
  }
  // In-app back buttons behave like the phone's back gesture when there is somewhere to go back to.
  function back(fallback) {
    if ((window.history.state?.depth ?? 0) > 0) window.history.back();
    else {
      window.history.replaceState({ depth: 0 }, '', `#${fallback}`);
      setRoute(routeFrom(fallback));
    }
  }

  const dishes = useMemo(() => findDishes(kitchen, setup), [kitchen, setup]);
  const activeTab = tab ?? 'ready';

  // New screens start at the top; coming back from a recipe returns to where you were.
  useLayoutEffect(() => {
    window.scrollTo(0, route.view === 'results' ? resultsScroll.current : 0);
  }, [route.view]);

  function showResults() {
    setTab(null);
    setShown(PAGE);
    resultsScroll.current = 0;
    go('results');
  }

  function openRecipe(match) {
    resultsScroll.current = window.scrollY;
    go(`recipe-${match.recipe.id}`);
  }

  function changePeople(n) {
    setPeople(n);
    save(local, PEOPLE_KEY, n);
  }

  if (route.view === 'setup') {
    return (
      <Setup
        setup={setup}
        onChange={setSetup}
        clockMeal={clockMeal}
        clockTime={clockTime}
        people={people}
        onPeople={changePeople}
        onBack={() => back('kitchen')}
        onNext={showResults}
      />
    );
  }

  if (route.view === 'results') {
    return (
      <Results
        dishes={dishes}
        setup={setup}
        onSetup={s => { setSetup(s); setTab(null); setShown(PAGE); }}
        people={people}
        onPeople={changePeople}
        clockMeal={clockMeal}
        clockTime={clockTime}
        tab={activeTab}
        onTab={t => { setTab(t); setShown(PAGE); }}
        shown={shown}
        onMore={() => setShown(s => s + PAGE)}
        onOpen={openRecipe}
        onAdd={id => { setKitchen(k => (k.includes(id) ? k : [...k, id])); setTab('ready'); setShown(PAGE); }}
        onBack={() => back('setup')}
      />
    );
  }

  if (route.view === 'recipe') {
    const match = matchRecipe(route.recipeId, kitchen, setup);
    if (match) return <Recipe match={match} people={people} onPeople={changePeople} onBack={() => back('results')} />;
  }

  return <Kitchen selected={kitchen} onChange={setKitchen} onNext={() => go('setup')} />;
}
