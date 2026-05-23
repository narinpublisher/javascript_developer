// === Board State ===
const board = { todo: [], inprogress: [], done: [] };

// === localStorage ===
function saveBoard() {
  localStorage.setItem('kanban-board', JSON.stringify(board));
}

function loadBoard() {
  const saved = localStorage.getItem('kanban-board');
  if (saved) {
    const p = JSON.parse(saved);
    board.todo       = p.todo       || [];
    board.inprogress = p.inprogress || [];
    board.done       = p.done       || [];
  } else {
    board.todo = [
      { id: 'seed-1', text: 'Read the project brief',          color: '#ffffff' },
      { id: 'seed-2', text: 'Set up the development environment', color: '#ffffff' },
      { id: 'seed-3', text: 'Write the HTML structure',         color: '#ffffff' },
    ];
    board.inprogress = [{ id: 'seed-4', text: 'Design the card component', color: '#fff3cd' }];
    board.done       = [{ id: 'seed-5', text: 'Define the data model',      color: '#d4edda' }];
  }
}

// === Card Element Factory ===
function createCardEl(card, column) {
  const el = document.createElement('div');
  el.className        = 'card';
  el.draggable        = true;
  el.dataset.id       = card.id;
  el.dataset.column   = column;
  el.style.background = card.color;
  el.innerHTML = `
    <p class="card-text">${card.text}</p>
    <button class="btn-delete" data-id="${card.id}" data-column="${column}">×</button>
  `;
  el.addEventListener('dragstart', (e) => {
    e.dataTransfer.setData('text/plain', JSON.stringify({ id: card.id, column }));
    e.dataTransfer.effectAllowed = 'move';
    el.classList.add('dragging');
  });
  el.addEventListener('dragend', () => el.classList.remove('dragging'));
  return el;
}

// === Render ===
function renderBoard() {
  ['todo', 'inprogress', 'done'].forEach(col => {
    const list  = document.querySelector(`#list-${col}`);
    const count = document.querySelector(`#count-${col}`);
    list.innerHTML = '';
    board[col].forEach(card => list.appendChild(createCardEl(card, col)));
    count.textContent = board[col].length;
  });
}

// === Drop Zones ===
function setupDropZones() {
  ['todo', 'inprogress', 'done'].forEach(col => {
    const list = document.querySelector(`#list-${col}`);
    list.addEventListener('dragover',  (e) => { e.preventDefault(); list.classList.add('drag-over'); });
    list.addEventListener('dragleave', ()  => list.classList.remove('drag-over'));
    list.addEventListener('drop', (e) => {
      e.preventDefault();
      list.classList.remove('drag-over');
      const { id, column: fromCol } = JSON.parse(e.dataTransfer.getData('text/plain'));
      moveCard(id, fromCol, col);
    });
  });
}

// === Mutations ===
function addCard(column, text, color = '#ffffff') {
  board[column].push({ id: `card-${Date.now()}`, text, color });
  saveBoard(); renderBoard();
}

function moveCard(cardId, fromCol, toCol) {
  if (fromCol === toCol) return;
  const idx = board[fromCol].findIndex(c => c.id === cardId);
  if (idx === -1) return;
  const [card] = board[fromCol].splice(idx, 1);
  board[toCol].push(card);
  saveBoard(); renderBoard();
}

function deleteCard(cardId, column) {
  if (!window.confirm('Delete this card? This cannot be undone.')) return;
  board[column] = board[column].filter(c => c.id !== cardId);
  saveBoard(); renderBoard();
}

// === Delegated Click Handler ===
document.querySelector('.board').addEventListener('click', (e) => {
  if (e.target.classList.contains('btn-add')) {
    const col   = e.target.dataset.column;
    const input = document.querySelector(`#input-${col}`);
    const text  = input.value.trim();
    if (!text) return;
    addCard(col, text, '#ffffff');
    input.value = '';
    return;
  }
  if (e.target.classList.contains('btn-delete')) {
    deleteCard(e.target.dataset.id, e.target.dataset.column);
  }
});

// === Init ===
loadBoard();
setupDropZones();
renderBoard();