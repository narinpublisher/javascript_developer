// === Question Bank ===
const questionBank = [
  {
    id:       1,
    question: 'What does the Array method map() return?',
    answer:   'A new array with each element transformed by the callback.',
    category: 'Array Methods'
  },
  {
    id:       2,
    question: 'What is the difference between == and ===?',
    answer:   '== compares values with type coercion; === compares values AND types without coercion.',
    category: 'Core JavaScript'
  },
  {
    id:       3,
    question: 'What does event.preventDefault() do?',
    answer:   'It stops the browser\'s default behavior for the event, such as form submission or link navigation.',
    category: 'DOM'
  },
  {
    id:       4,
    question: 'What is a closure?',
    answer:   'A function that retains access to variables from its outer scope even after that outer function has returned.',
    category: 'Core JavaScript'
  },
  {
    id:       5,
    question: 'What does Array.filter() return when no items pass the test?',
    answer:   'An empty array []. It never returns null or undefined.',
    category: 'Array Methods'
  },
  {
    id:       6,
    question: 'What is the purpose of async/await?',
    answer:   'To write asynchronous code that reads like synchronous code, using Promises under the hood.',
    category: 'Async'
  },
  {
    id:       7,
    question: 'What does localStorage.setItem() accept as its second argument?',
    answer:   'A string. Use JSON.stringify() to store objects and JSON.parse() to retrieve them.',
    category: 'Browser APIs'
  },
  {
    id:       8,
    question: 'What is event delegation?',
    answer:   'Attaching a single event listener to a parent element and using event.target to identify which child was clicked.',
    category: 'DOM'
  },
  {
    id:       9,
    question: 'What does the spread operator ... do to an array?',
    answer:   'It expands the array into individual elements. [...arr] creates a shallow copy.',
    category: 'Core JavaScript'
  },
  {
    id:       10,
    question: 'What does reduce() require as its second argument, and why?',
    answer:   'An initial value for the accumulator. Without it, reduce() uses the first element as the start, which fails on empty arrays.',
    category: 'Array Methods'
  },
];
 
// === State ===
let questions     = [];
let currentIndex  = 0;
let score         = 0;
let totalAnswered = 0;
let isFlipped     = false;
let isFinished    = false;
 
// === Element References ===
const card          = document.querySelector('#card');
const answerBtns    = document.querySelector('#answer-btns');
const correctBtn    = document.querySelector('#correct-btn');
const wrongBtn      = document.querySelector('#wrong-btn');
const scoreVal      = document.querySelector('#score-val');
const progressLabel = document.querySelector('#progress-label');
const progressBar   = document.querySelector('#progress-bar');
 
// === Shuffle (Fisher-Yates) ===
function shuffle(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}
 
// === Render Card ===
function renderCard() {
  if (isFinished) return;
  const q = questions[currentIndex];
  document.querySelector('#question-text').textContent  = q.question;
  document.querySelector('#answer-text').textContent    = q.answer;
  document.querySelector('#category-badge').textContent = q.category;
  isFlipped = false;
  card.classList.remove('flipped');
  answerBtns.classList.add('hidden');
  progressLabel.textContent = `Card ${currentIndex + 1} of ${questions.length}`;
  progressBar.style.width   = `${(currentIndex / questions.length) * 100}%`;
}
 
// === Event Listeners ===
card.addEventListener('click', () => {
  if (isFlipped) return;
  isFlipped = true;
  card.classList.add('flipped');
  answerBtns.classList.remove('hidden');
});
 
correctBtn.addEventListener('click', () => handleAnswer(true));
wrongBtn.addEventListener('click',   () => handleAnswer(false));
 
// === Handle Answer ===
function handleAnswer(isCorrect) {
  if (isCorrect) score++;
  totalAnswered++;
  scoreVal.textContent = score;
  currentIndex++;
  if (currentIndex >= questions.length) {
    isFinished = true;
    showSummary();
  } else {
    renderCard();
  }
}
 
// === Grade ===
function getGrade(pct) {
  if (pct >= 90) return { letter: 'A', message: 'Outstanding! You know your JavaScript.' };
  if (pct >= 80) return { letter: 'B', message: "Great work. A few more review sessions and you'll be solid." };    
  if (pct >= 70) return { letter: 'C', message: 'Not bad. Focus on the questions you missed.' };
  if (pct >= 60) return { letter: 'D', message: 'Keep practicing. Review the Core JavaScript section.' };
  return         { letter: 'F', message: 'Time to go back to basics. Re-read Part 1 and try again.' };
}
 
// === Show Summary ===
function showSummary() {
  document.querySelector('.card-scene').classList.add('hidden');
  document.querySelector('#answer-btns').classList.add('hidden');
  document.querySelector('#category-badge').classList.add('hidden');
  progressBar.style.width = '100%';
  const pct   = Math.round((score / questions.length) * 100);
  const grade = getGrade(pct);
  document.querySelector('#summary-score').textContent =
    `You scored ${score} out of ${questions.length} (${pct}%)`;
  document.querySelector('#summary-grade').textContent =
    `${grade.letter} — ${grade.message}`;
  document.querySelector('#summary').classList.remove('hidden');
}
 
// === Restart ===
document.querySelector('#restart-btn').addEventListener('click', () => {
  currentIndex = 0; score = 0; totalAnswered = 0;
  isFlipped = false; isFinished = false;
  scoreVal.textContent = '0';
  document.querySelector('#summary').classList.add('hidden');
  document.querySelector('.card-scene').classList.remove('hidden');
  document.querySelector('#category-badge').classList.remove('hidden');
  questions = shuffle(questionBank);
  renderCard();
});
 
// === Init ===
questions = shuffle(questionBank);
renderCard();
