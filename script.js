// Global variables
let expenses = JSON.parse(localStorage.getItem("expenses")) || [];
let editIndex = null; // Tracks the expense being edited

const form = document.getElementById("expense-form");
const expenseList = document.getElementById("expense-list");
const ctx = document.getElementById("expense-chart").getContext("2d");
let expenseChart;

// Form Submit (Add / Update)
form.addEventListener("submit", function(e) {
    e.preventDefault();

    // Get input values safely
    const name = document.getElementById("expense-name").value.trim() || "No Name";
    const amount = parseFloat(document.getElementById("expense-amount").value) || 0;
    const category = document.getElementById("expense-category").value || "Others";

    const expense = { name, amount, category };

    if (editIndex !== null) {
        // Update existing expense
        expenses[editIndex] = expense;
        editIndex = null; // Reset after updating
    } else {
        // Add new expense
        expenses.push(expense);
    }

    // Save to localStorage
    localStorage.setItem("expenses", JSON.stringify(expenses));

    // Update UI
    displayExpenses();
    updateChart();
    form.reset();
});

// Display expenses list
function displayExpenses() {
    expenseList.innerHTML = "";
    expenses.forEach((expense, index) => {
        const div = document.createElement("div");
        div.classList.add("expense-item");
        div.innerHTML = `
            <span>${expense.name} - ₹${expense.amount.toFixed(2)} (${expense.category})</span>
            <button onclick="editExpense(${index})">Edit</button>
            <button onclick="deleteExpense(${index})">Delete</button>
        `;
        expenseList.appendChild(div);
    });
}

// Edit expense
function editExpense(index) {
    const expense = expenses[index];

    // Pre-fill form with existing data
    document.getElementById("expense-name").value = expense.name;
    document.getElementById("expense-amount").value = expense.amount;
    document.getElementById("expense-category").value = expense.category;

    // Set editIndex to track which expense to update
    editIndex = index;
}

// Delete expense
function deleteExpense(index) {
    expenses.splice(index, 1);
    localStorage.setItem("expenses", JSON.stringify(expenses));
    displayExpenses();
    updateChart();
}

// Chart.js visualization
function updateChart() {
    const categories = {};
    expenses.forEach(exp => {
        categories[exp.category] = (categories[exp.category] || 0) + exp.amount;
    });

    const data = {
        labels: Object.keys(categories),
        datasets: [{
            label: 'Expenses by Category',
            data: Object.values(categories),
            backgroundColor: [
                'rgba(75, 192, 192, 0.6)',
                'rgba(255, 99, 132, 0.6)',
                'rgba(255, 206, 86, 0.6)',
                'rgba(153, 102, 255, 0.6)',
                'rgba(54, 162, 235, 0.6)',
                'rgba(255, 159, 64, 0.6)',
                'rgba(199, 199, 199, 0.6)',
                'rgba(83, 102, 255, 0.6)',
                'rgba(255, 102, 178, 0.6)',
                'rgba(201, 203, 207, 0.6)'
            ],
        }]
    };

    if (expenseChart) expenseChart.destroy();

    expenseChart = new Chart(ctx, {
        type: 'pie',
        data: data,
    });
}

// Initialize UI
displayExpenses();
updateChart();
