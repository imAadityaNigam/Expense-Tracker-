let income = 0;
let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

const ctx = document.getElementById("expenseChart").getContext("2d");

let chart = new Chart(ctx, {
  type: "pie",
  data: {
    labels: [],
    datasets: [{
      data: [],
      backgroundColor: [
        "#ff6384","#36a2eb","#ffcd56","#4bc0c0",
        "#9966ff","#ff9f40","#c9cbcf","#2ecc71"
      ]
    }]
  }
});

function setIncome() {
  income = Number(document.getElementById("income").value);
  updateSummary();
}

function addExpense() {
  const category = document.getElementById("category").value;
  const title = document.getElementById("title").value;
  const amount = Number(document.getElementById("amount").value);

  if (!title || !amount) {
    alert("Fill all fields");
    return;
  }

  expenses.push({ category, title, amount });
  localStorage.setItem("expenses", JSON.stringify(expenses));

  document.getElementById("title").value = "";
  document.getElementById("amount").value = "";

  updateSummary();
}

function updateSummary() {
  let total = expenses.reduce((sum, e) => sum + e.amount, 0);
  document.getElementById("totalExpense").innerText = `₹${total}`;
  document.getElementById("balance").innerText = `₹${income - total}`;
  updateChart();
}

function updateChart() {
  let data = {};

  expenses.forEach(e => {
    data[e.category] = (data[e.category] || 0) + e.amount;
  });

  chart.data.labels = Object.keys(data);
  chart.data.datasets[0].data = Object.values(data);
  chart.update();
}

updateSummary();