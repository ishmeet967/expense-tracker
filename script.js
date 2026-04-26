// ---------------- STATE ----------------

let expenses = [];
let editingIndex = null;

let currentSort = "default";
let searchQuery = "";
let selectedCategory = "all";

const categories = ["food", "travel", "bills", "shopping", "other"];

// ---------------- DOM ----------------

const expenseList = document.querySelector("#expense-list");
const statsDiv = document.querySelector("#stats");
const expenseForm = document.querySelector("#expense-form");

const nameInput = document.querySelector("#nameInput");
const amountInput = document.querySelector("#amountInput");
const categoryInput = document.querySelector("#categoryInput");
const searchInput = document.querySelector("#searchInput");
const message = document.querySelector("#message");
const submitBtn = document.querySelector("#submitBtn");

const filterSelect = document.querySelector("#filter-category");
const sortSelect = document.querySelector("#sort");

// ---------------- MESSAGE ----------------

function showMessage(text, type) {
  message.textContent = text;

  if (type === "error") {
    message.style.color = "red";
  } else {
    message.style.color = "green";
  }

  setTimeout(() => {
    message.textContent = "";
  }, 2000);
}

// ---------------- VALIDATION ----------------

function validateForm() {
  const name = nameInput.value.trim();
  const amount = amountInput.value.trim();
  const category = categoryInput.value;

  submitBtn.disabled =
    name === "" || amount === "" ||  category === "" || isNaN(Number(amount));
}

// ---------------- RENDER CATEGORIES ----------------

function renderCategories() {
  categories.forEach(function(category) {
    const option = document.creatElement("option");
    option.value = category;
    option.textContent = category;

    categoryInput.appendChild(option);

    // also add to filter dropdown
    const filterOption = document.createElement("option");
    filterOption.value = category;
    filterOption.textContent = category;
    filterSelect.appendChild(filterOption);
  });
}

// ---------------- RENDER ITEM ----------------

function renderItem(expense, index) {
  const li = document.createElement("li");
  li.textContent = `${expense.name} - ₹${expense.amount} - ${expense.category}`;

  li.addEventListener("click", function () {
    deleteExpense(index);
  });

  li.addEventListener("dblclick", function () {
    startEdit(index);
  });

  return li;
}

// ---------------- RENDER LIST ----------------

function renderList(items) {
  expenseList.innerHTML = "";

  if (items.length === 0) {
    const li = document.createElement("li");

    if (searchQuery !== "") {
      li.textContent = "No matching results";
    } else if (selectedCategory !== "all") {
      li.textContent = "No items in this category";
    } else {
      li.textContent = "No expenses available";
    }

    expenseList.appendChild(li);
    return;
  }

  items.forEach(function (expense) {
    const index = expenses.indexOf(expense);
    const li = renderItem(expense, index);
    expenseList.appendChild(li);
  });
}

// ---------------- RENDER STATS ----------------

function renderStats() {
  let total = 0;

  expenses.forEach(function (expense) {
    total += expense.amount;
  });

  statsDiv.textContent = `Total: ₹${total}`;
}

// ---------------- FILTER ----------------

function filterExpenses(expenses, searchQuery, category) {
  let result = expenses;

  if (searchQuery !== "") {
    result = result.filter(function (x) {
      return x.name.toLowerCase().includes(searchQuery.toLowerCase());
    });
  }

  if (category !== "all") {
    result = result.filter(function (expense) {
      return expense.category === category;
    });
  }

  return result;
}

// ---------------- SORT ----------------

function sortExpenses(filtered, sortOption) {
  let result = filtered.slice();

  if (sortOption === "low") {
    result.sort(function (a, b) {
      return a.amount - b.amount;
    });
  }

  if (sortOption === "high") {
    result.sort(function (a, b) {
      return b.amount - a.amount;
    });
  }

  return result;
}

// ---------------- MAIN RENDER ----------------

function renderExpenses() {
  const filtered = filterExpenses(expenses, searchQuery, selectedCategory);
  const sorted = sortExpenses(filtered, currentSort);

  renderList(sorted);
  renderStats();
}

// ---------------- SAVE (ADD / UPDATE) ----------------

function saveExpense(data) {
  const { name, amount, category } = data;

  if (
    name === "" ||
    amount === "" ||
    category === "" ||
    isNaN(Number(amount))
  ) {
    showMessage("Invalid input", "error");
    return;
  }

  const duplicate = expenses.some(function (expense, index) {
    return (
      expense.name.toLowerCase() === name.toLowerCase() &&
      index !== editingIndex
    );
  });

  if (duplicate) {
    showMessage("Expense already exists", "error");
    return;
  }

  const newExpense = {
    name,
    amount: Number(amount),
    category,
  };

  if (editingIndex !== null) {
    expenses[editingIndex] = newExpense;
    showMessage("Expense updated", "success");
  } else {
    expenses.push(newExpense);
    showMessage("Expense added", "success");
  }

  editingIndex = null;

  nameInput.value = "";
  amountInput.value = "";
  categoryInput.value = "";

  submitBtn.textContent = "Add Expense";
  nameInput.focus();

  renderExpenses();
}

// ---------------- EDIT ----------------

function startEdit(index) {
  const expense = expenses[index];
  if (!expense) return;

  editingIndex = index;

  nameInput.value = expense.name;
  amountInput.value = expense.amount;
  categoryInput.value = expense.category;

  submitBtn.textContent = "Update Expense";
}

// ---------------- DELETE ----------------

function deleteExpense(index) {
  expenses = expenses.filter(function (_, i) {
    return i !== index;
  });

  if (editingIndex === index) {
    editingIndex = null;
  }

  showMessage("Expense deleted", "success");
  renderExpenses();
}

// ---------------- EVENTS ----------------

// form
expenseForm.addEventListener("submit", function (event) {
  event.preventDefault();

  saveExpense({
    name: nameInput.value.trim(),
    amount: amountInput.value.trim(),
    category: categoryInput.value,
  });
});

// input validation
nameInput.addEventListener("input", validateForm);
amountInput.addEventListener("input", validateForm);
categoryInput.addEventListener("change", validateForm);

// search
searchInput.addEventListener("input", function () {
  searchQuery = searchInput.value.trim();
  renderExpenses();
});

// filter
filterSelect.addEventListener("change", function () {
  selectedCategory = filterSelect.value;
  renderExpenses();
});

// sort
sortSelect.addEventListener("change", function () {
  currentSort = sortSelect.value;
  renderExpenses();
});

// ---------------- INIT ----------------

renderCategories();
validateForm();
renderExpenses();