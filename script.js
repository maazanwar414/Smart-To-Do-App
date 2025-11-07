const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const clearAll = document.getElementById("clearAll");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

renderTasks();

// Add Task
addBtn.addEventListener("click", () => {
  const text = taskInput.value.trim();
  if (text === "") return alert("Enter a task first!");
  tasks.push({ text, completed: false });
  saveAndRender();
  taskInput.value = "";
});

// Toggle Complete / Delete
taskList.addEventListener("click", (e) => {
  const index = e.target.closest("li").dataset.index;
  if (e.target.classList.contains("btn-del")) {
    tasks.splice(index, 1);
  } else {
    tasks[index].completed = !tasks[index].completed;
  }
  saveAndRender();
});

// Clear All
clearAll.addEventListener("click", () => {
  if (tasks.length === 0) return alert("No tasks to clear!");
  if (confirm("Delete all tasks?")) {
    tasks = [];
    saveAndRender();
  }
});

// Save and Render
function saveAndRender() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
  renderTasks();
}

// Render Function
function renderTasks() {
  taskList.innerHTML = "";
  tasks.forEach((task, i) => {
    const li = document.createElement("li");
    li.dataset.index = i;
    li.className = task.completed ? "completed" : "";
    li.innerHTML = `
      <span>${task.text}</span>
      <button class="btn-del">🗑</button>
    `;
    taskList.appendChild(li);
  });
}
