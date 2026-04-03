function setBudget() {
  const budgetInput = document.getElementById("budgetInput").value;

  totalBudget = Number(budgetInput);
  document.getElementById("budget").textContent = "₦" + totalBudget;

  updateBalance();
  const removal = [];
}

function addExpense() {
  const title = document.getElementById("titleInput").value;
  const amount = Number(document.getElementById("amountInput").value);

  totalExpenses += amount;

  document.getElementById("expenses").textContent = "₦" + totalExpenses;

  const li = document.createElement("li");

  li.innerHTML = `
    <span>${title}</span>
    <span>₦${amount}</span>
    <button onclick="removeExpense(this)">Remove</button>
  `;

  document.getElementById("list").appendChild(li);

  updateBalance();
}
function removeExpense(button) {
  removal.splice(Id, 1);
  addExpense();
}

function updateBalance() {
  const balance = totalBudget - totalExpenses;
  document.getElementById("balance").textContent = "₦" + balance;
}

let totalBudget = 0;
let totalExpenses = 0;
