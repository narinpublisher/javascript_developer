// === Element References ===
const billInput   = document.querySelector('#bill');
const tipInput    = document.querySelector('#tip');
const peopleInput = document.querySelector('#people');
const errorMsg    = document.querySelector('#error-msg');
 
const tipAmountEl = document.querySelector('#tip-amount');
const totalBillEl = document.querySelector('#total-bill');
const perPersonEl = document.querySelector('#per-person');
 
// === Event Listeners ===
billInput.addEventListener('input', calculateTip);
tipInput.addEventListener('input', calculateTip);
peopleInput.addEventListener('input', calculateTip);
 
// === Helper: Parse and Validate ===
function getValidNumber(input) {
  const val = parseFloat(input.value);
  if (isNaN(val) || val < 0) return null;
  return val;
}
 
// === Core Calculation ===
function calculateTip() {
  const bill   = getValidNumber(billInput);
  const tipPct = getValidNumber(tipInput);
  const people = getValidNumber(peopleInput);
 
  errorMsg.textContent = '';
 
  if (bill === null) {
    errorMsg.textContent = 'Please enter a valid bill amount.';
    resetOutputs();
    return;
  }
  if (tipPct === null) {
    errorMsg.textContent = 'Please enter a tip percentage.';
    resetOutputs();
    return;
  }
  if (people === null) {
    errorMsg.textContent = 'Number of people must be at least 1.';
    resetOutputs();
    return;
  }
 
  const tipAmount = bill * (tipPct / 100);
  const total     = bill + tipAmount;
  const perPerson = total / people;
 
  tipAmountEl.textContent = `$${tipAmount.toFixed(2)}`;
  totalBillEl.textContent = `$${total.toFixed(2)}`;
  perPersonEl.textContent = `$${perPerson.toFixed(2)}`;
}
 
// === Reset Outputs ===
function resetOutputs() {
  tipAmountEl.textContent = '$0.00';
  totalBillEl.textContent = '$0.00';
  perPersonEl.textContent = '$0.00';
}