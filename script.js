let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

function addExpense() {
    let title = document.getElementById("title").value;
    let amount = document.getElementById("amount").value;
    let category = document.getElementById("category").value;

    if (title === "" || amount === "") {
        alert("Fill all fields");
        return;
    }

    let expense = {
        id: Date.now(),
        title,
        amount: Number(amount),
        category
    };

    expenses.push(expense);
    saveData();
    displayExpenses();
}

function displayExpenses() {
    let list = document.getElementById("list");
    list.innerHTML = "";

    let total = 0;

    expenses.forEach(exp => {
        total += exp.amount;

        let li = document.createElement("li");
        li.innerHTML = `${exp.title} - ₹${exp.amount} (${exp.category})
        <button onclick="deleteExpense(${exp.id})">X</button>`;

        list.appendChild(li);
    });

    document.getElementById("total").innerText = total;
}

function deleteExpense(id) {
    expenses = expenses.filter(exp => exp.id !== id);
    saveData();
    displayExpenses();
}

function saveData() {
    localStorage.setItem("expenses", JSON.stringify(expenses));
}

displayExpenses();