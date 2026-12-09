export const questions = [
  {
    id: 'diet',
    question: 'First things first: anything you don’t eat?',
    options: [
      { label: 'I eat everything', value: 'any', emoji: '🍽️' },
      { label: 'Pescatarian: fish, no meat', value: 'pescatarian', emoji: '🐟' },
      { label: 'Vegetarian', value: 'vegetarian', emoji: '🥕' },
      { label: 'Vegan', value: 'vegan', emoji: '🌱' },
    ],
  },
  {
    id: 'time',
    question: 'How long do you want to spend cooking on a weeknight?',
    options: [
      { label: '20 minutes, tops', value: 'quick', emoji: '⚡' },
      { label: 'Around half an hour', value: 'normal', emoji: '⏱️' },
      { label: 'I enjoy taking my time', value: 'slow', emoji: '🍷' },
    ],
  },
  {
    id: 'nights',
    question: 'How many dinners should I plan?',
    options: [
      { label: '3 nights: just the weekdays I’m home', value: 3, emoji: '🗓️' },
      { label: '5 nights: the working week', value: 5, emoji: '💼' },
      { label: 'All 7: the whole week', value: 7, emoji: '🏡' },
    ],
  },
  {
    id: 'shopping',
    question: 'Last one. How do you feel about a grocery run?',
    options: [
      { label: 'Fridge only. I’m not going out.', value: 'none', emoji: '🛋️' },
      { label: 'A few items is fine', value: 'few', emoji: '🧺' },
      { label: 'Happy to shop for the best plan', value: 'happy', emoji: '🛒' },
    ],
  },
];
