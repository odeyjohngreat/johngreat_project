const balanceEl = document.getElementById("balance")
const incomecontainerEl = document.getElementById("income-container")
const expensecontainerEl = document.getElementById("expense-container")
const transactionlistEl = document.getElementById("transaction-list")
const transactionformEl = document.getElementById("transaction-form")
const descriptionEl = document.getElementById("description")
const amountEl = document.getElementById("amount")

let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

transactionformEl.addEventListener("submit", addTransaction);
window.addEventListener("DOMContentLoaded", () => {
  updateTransactionList();
  updateSummary();
});

function addTransaction(event) {
  event.preventDefault();

  const description = descriptionEl.value.trim();
  const amount = parseFloat(amountEl.value);

  if (!description || Number.isNaN(amount) || amount === 0) {
    alert("Please enter a description and a non-zero amount.");
    return;
  }

  const transaction = {
    id: Date.now(),
    description,
    amount,
  };

  transactions.push(transaction);
  localStorage.setItem("transactions", JSON.stringify(transactions));

  updateTransactionList();
  updateSummary();
  transactionformEl.reset();
}

function updateTransactionList() {
  transactionlistEl.innerHTML = "";

  const sortedTransactions = [...transactions].reverse();

  if (sortedTransactions.length === 0) {
    transactionlistEl.innerHTML = `<li class="transaction empty">No transactions yet.</li>`;
    return;
  }

  sortedTransactions.forEach((transaction) => {
    const transactionEl = createTransactionElement(transaction);
    transactionlistEl.appendChild(transactionEl);
  });
}

function createTransactionElement(transaction) {
  const li = document.createElement("li");
  li.classList.add("transaction");
  li.classList.add(transaction.amount >= 0 ? "income" : "expense");

  const formattedAmount = `${transaction.amount < 0 ? "-" : ""}£${Math.abs(transaction.amount).toFixed(2)}`;

  li.innerHTML = `
        <span>${transaction.description}</span>
        <span>${formattedAmount}
            <button class="delete-btn" type="button" onclick="removeTransaction(${transaction.id})">×</button>
        </span>
    `;
  return li;
}

function removeTransaction(id) {
  transactions = transactions.filter((transaction) => transaction.id !== id);
  localStorage.setItem("transactions", JSON.stringify(transactions));
  updateTransactionList();
  updateSummary();
}

function updateSummary() {
  const amounts = transactions.map((transaction) => transaction.amount);
  const total = amounts.reduce((sum, value) => sum + value, 0);
  const income = amounts.filter((value) => value > 0).reduce((sum, value) => sum + value, 0);
  const expenses = amounts.filter((value) => value < 0).reduce((sum, value) => sum + value, 0);

  balanceEl.textContent = `£${total.toFixed(2)}`;
  incomecontainerEl.textContent = `£${income.toFixed(2)}`;
  expensecontainerEl.textContent = `£${Math.abs(expenses).toFixed(2)}`;
}
