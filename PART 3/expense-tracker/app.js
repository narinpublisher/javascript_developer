// === Data ===
let expenses      = [];
let nextId        = 1;
let currentFilter = 'all';
 
// === Element References ===
const descInput      = document.querySelector('#desc-input');
const amountInput    = document.querySelector('#amount-input');
const categorySelect = document.querySelector('#category-select');
const addBtn         = document.querySelector('#add-btn');
const filterSelect   = document.querySelector('#filter-select');
const expenseList    = document.querySelector('#expense-list');
const grandTotalEl   = document.querySelector('#grand-total');
const formError      = document.querySelector('#form-error');
const breakdownEl    = document.querySelector('#breakdown');
 
// === Event Listeners ===
addBtn.addEventListener('click', addExpense);
filterSelect.addEventListener('change', () => {
  currentFilter = filterSelect.value;
  render();
});
expenseList.addEventListener('click', (event) => {
  if (event.target.classList.contains('delete-btn')) {
    const id = parseInt(event.target.dataset.id);
    deleteExpense(id);
  }
});
 
// === Add Expense ===
function addExpense() {
  const description = descInput.value.trim();
  const amount      = parseFloat(amountInput.value);
  const category    = categorySelect.value;
 
  if (!description) {
    formError.textContent = 'Please enter a description.';
    return;
  }
  if (isNaN(amount) || amount <= 0) {
    formError.textContent = 'Please enter a valid amount greater than zero.';
    return;
  }
  formError.textContent = '';
 
  expenses.push({ id: nextId, description, amount, category });
  nextId++;
  descInput.value = '';
  amountInput.value = '';
  descInput.focus();
  render();
}
 
// === Delete Expense ===
function deleteExpense(id) {
  expenses = expenses.filter(expense => expense.id !== id);
  render();
}
 
// === Render ===
function render() {
  const displayList = currentFilter === 'all'
    ? expenses
    : expenses.filter(e => e.category === currentFilter);
 
  expenseList.innerHTML = '';
 
  if (displayList.length === 0) {
    expenseList.innerHTML = '<li class="empty-state">No expenses yet. Add one above.</li>';
    updateTotal();
    updateBreakdown();
    return;
  }
 
  [...displayList].reverse().forEach(expense => {
    expenseList.appendChild(createExpenseItem(expense));
  });
 
  updateTotal();
  updateBreakdown();
}
 
// === Create One Expense List Item ===
function createExpenseItem(expense) {
  const li = document.createElement('li');
  li.classList.add('expense-item');
  li.innerHTML = `
    <div class="expense-info">
      <span class="expense-desc">${expense.description}</span>
      <span class="expense-cat tag tag-${expense.category}">${expense.category}</span>
    </div>
    <div class="expense-right">
      <span class="expense-amount">$${expense.amount.toFixed(2)}</span>
      <button class="delete-btn" data-id="${expense.id}">&#128465;</button>
    </div>
  `;
  return li;
}
 
// === Update Grand Total ===
function updateTotal() {
  const total = expenses.reduce((sum, e) => sum + e.amount, 0);
  grandTotalEl.textContent = `$${total.toFixed(2)}`;
}
 
// === Category Breakdown ===
function getBreakdown() {
  const initial = { food: 0, transport: 0, utilities: 0, other: 0 };
  return expenses.reduce((groups, e) => {
    groups[e.category] += e.amount;
    return groups;
  }, initial);
}
 
function updateBreakdown() {
  if (expenses.length === 0) { breakdownEl.innerHTML = ''; return; }
 
  const breakdown  = getBreakdown();
  const grandTotal = expenses.reduce((sum, e) => sum + e.amount, 0);
  const categories = ['food', 'transport', 'utilities', 'other'];
 
  breakdownEl.innerHTML = categories
    .filter(cat => breakdown[cat] > 0)
    .map(cat => {
      const pct = ((breakdown[cat] / grandTotal) * 100).toFixed(1);
      return `
        <div class="breakdown-row">
          <span class="bd-label">${cat}</span>
          <div class="bd-bar-wrap">
            <div class="bd-bar bd-bar-${cat}" style="width:${pct}%"></div>
          </div>
          <span class="bd-amount">$${breakdown[cat].toFixed(2)}</span>
          <span class="bd-pct">${pct}%</span>
        </div>
      `;
    })
    .join('');
}
 
// === Initial Render ===
render();