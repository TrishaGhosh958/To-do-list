let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

window.onload = () => {
  loadTasks();
  updateCounts();
  document.getElementById("theme-toggle").onclick = toggleTheme;
  if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
  }
};

function addTask() {
  const text = document.getElementById("task-input").value.trim();
  const date = document.getElementById("task-date").value;
  const priority = document.getElementById("task-priority").value;
  const category = document.getElementById("task-category").value;

  if (!text) return;

  const newTask = {
    id: Date.now(),
    text,
    date,
    priority,
    category,
    completed: false,
  };

  tasks.push(newTask);
  saveTasks();
  loadTasks();
  clearInputs();
  updateCounts();
}

function clearInputs() {
  document.getElementById("task-input").value = "";
  document.getElementById("task-date").value = "";
  document.getElementById("task-priority").value = "Medium";
  document.getElementById("task-category").value = "General";
}

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {
  const taskList = document.getElementById("task-list");
  taskList.innerHTML = "";

  const statusFilter = document.getElementById("filter-status").value;
  const categoryFilter = document.getElementById("filter-category").value;

  tasks.forEach(task => {
    if (
      (statusFilter === "Completed" && !task.completed) ||
      (statusFilter === "Pending" && task.completed) ||
      (categoryFilter !== "All" && task.category !== categoryFilter)
    ) {
      return;
    }

    const li = document.createElement("li");
    if (task.completed) li.classList.add("completed");

    const info = document.createElement("div");
    info.className = "info";
    info.innerHTML = `<strong>${task.text}</strong>
      <div class="meta">
        Due: ${task.date || "N/A"} |
        Priority: ${task.priority} |
        Category: ${task.category}
      </div>`;

    li.appendChild(info);

    const actions = document.createElement("div");
    actions.className = "actions";

    const completeBtn = document.createElement("button");
    completeBtn.textContent = task.completed ? "Undo" : "Done";
    completeBtn.onclick = () => {
      task.completed = !task.completed;
      saveTasks();
      loadTasks();
      updateCounts();
    };
    actions.appendChild(completeBtn);

    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.className = "edit";
    editBtn.onclick = () => editTask(task.id);
    actions.appendChild(editBtn);

    const delBtn = document.createElement("button");
    delBtn.textContent = "X";
    delBtn.onclick = () => {
      tasks = tasks.filter(t => t.id !== task.id);
      saveTasks();
      loadTasks();
      updateCounts();
    };
    actions.appendChild(delBtn);

    li.appendChild(actions);
    document.getElementById("task-list").appendChild(li);
  });
}

function editTask(id) {
  const task = tasks.find(t => t.id === id);
  if (!task) return;

  document.getElementById("task-input").value = task.text;
  document.getElementById("task-date").value = task.date;
  document.getElementById("task-priority").value = task.priority;
  document.getElementById("task-category").value = task.category;

  tasks = tasks.filter(t => t.id !== id);
  saveTasks();
  loadTasks();
}

function updateCounts() {
  const total = tasks.length;
  const completed = tasks.filter(t => t.completed).length;
  const pending = total - completed;

  document.getElementById("total-count").textContent = total;
  document.getElementById("completed-count").textContent = completed;
  document.getElementById("pending-count").textContent = pending;
}

function filterTasks() {
  loadTasks();
}

function toggleTheme() {
  document.body.classList.toggle("dark");
  const theme = document.body.classList.contains("dark") ? "dark" : "light";
  localStorage.setItem("theme", theme);
}
 