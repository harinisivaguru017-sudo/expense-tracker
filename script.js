
const expenseForm = document.getElementById("expenseForm");

const expenseList = document.getElementById("expenseList");

const totalExpense = document.getElementById("totalExpense");

const totalTransactions = document.getElementById("totalTransactions");

const emptyMessage = document.getElementById("emptyMessage");

// Load saved expenses from browser storage
let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

// Set today's date automatically
document.getElementById("date").value =
    new Date().toLocaleDateString("en-CA");

// Add a new expense
expenseForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const title = document.getElementById("title").value.trim();

    const amount = parseFloat(
        document.getElementById("amount").value
    );

    const category = document.getElementById("category").value;

    const date = document.getElementById("date").value;

    if (!title || !category || !date ||
        !Number.isFinite(amount) || amount <= 0) {
        alert("Please enter valid expense details.");
        return;
    }

    const expense = {
        id: Date.now(),
        title: title,
        amount: amount,
        category: category,
        date: date
    };

    expenses.push(expense);

    saveExpenses();

    displayExpenses();

    expenseForm.reset();

    document.getElementById("date").value =
        new Date().toLocaleDateString("en-CA");
});

// Save expenses in local storage
function saveExpenses() {

    localStorage.setItem("expenses", JSON.stringify(expenses));

}

// Display all expenses
function displayExpenses() {

    expenseList.innerHTML = "";

    let total = 0;

    const sortedExpenses = [...expenses].sort(
        (a, b) => b.id - a.id
    );

    sortedExpenses.forEach(function(expense) {

        total += expense.amount;

        const row = document.createElement("tr");

        const nameCell = document.createElement("td");
        nameCell.textContent = expense.title;

        const categoryCell = document.createElement("td");
        categoryCell.textContent = expense.category;

        const dateCell = document.createElement("td");
        dateCell.textContent = expense.date;

        const amountCell = document.createElement("td");
        amountCell.textContent =
            "₹" + expense.amount.toFixed(2);

        const actionCell = document.createElement("td");

        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";

        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", function() {
            deleteExpense(expense.id);
        });

        actionCell.appendChild(deleteButton);

        row.appendChild(nameCell);
        row.appendChild(categoryCell);
        row.appendChild(dateCell);
        row.appendChild(amountCell);
        row.appendChild(actionCell);

        expenseList.appendChild(row);

    });

    totalExpense.textContent = "₹" + total.toFixed(2);

    totalTransactions.textContent = expenses.length;

    emptyMessage.style.display =
        expenses.length === 0 ? "block" : "none";

}

// Delete an expense
function deleteExpense(id) {

    expenses = expenses.filter(function(expense) {
        return expense.id !== id;
    });

    saveExpenses();

    displayExpenses();

}

// Display saved expenses when website opens
displayExpenses();
