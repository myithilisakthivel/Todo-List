let tasks = [];
let filter = "all";

function addTask() {
  const input = document.getElementById("taskInput");
  const text = input.value.trim();

  if (text === "") {
    alert("Task cannot be empty!");
    return;
  }

  tasks.push({
    id: Date.now(),
    text,
    completed: false
  });

  input.value = "";
  renderTasks();
}

function renderTasks() {
  const list = document.getElementById("taskList");
  const search = document.getElementById("searchInput").value.toLowerCase();

  list.innerHTML = "";

  let filtered = tasks.filter(task => {
    if (filter === "completed") return task.completed;
    if (filter === "pending") return !task.completed;
    return true;
  });

  filtered = filtered.filter(task =>
    task.text.toLowerCase().includes(search)
  );

  filtered.forEach(task => {
    const li = document.createElement("li");

    li.innerHTML = `
      <span class="${task.completed ? 'completed' : ''}">
        ${task.text}
      </span>
      <div class="actions">
        <button class="done-btn" onclick="toggleTask(${task.id})">✔</button>
        <button class="edit-btn" onclick="editTask(${task.id})">✏</button>
        <button class="delete-btn" onclick="deleteTask(${task.id})">🗑</button>
      </div>
    `;

    list.appendChild(li);
  });

  updateStats();
}

function toggleTask(id) {
  tasks = tasks.map(t => {
    if (t.id === id) t.completed = !t.completed;
    return t;
  });
  renderTasks();
}

function deleteTask(id) {
  tasks = tasks.filter(t => t.id !== id);
  renderTasks();
}

function editTask(id) {
  const newText = prompt("Edit task:");
  if (!newText) return;

  tasks = tasks.map(t => {
    if (t.id === id) t.text = newText;
    return t;
  });

  renderTasks();
}

function setFilter(type) {
  filter = type;

  document.querySelectorAll(".filters button").forEach(btn => {
    btn.classList.remove("active");
  });

  event.target.classList.add("active");

  renderTasks();
}

function updateStats() {
  document.getElementById("total").innerText = tasks.length;
  document.getElementById("done").innerText =
    tasks.filter(t => t.completed).length;
  document.getElementById("pending").innerText =
    tasks.filter(t => !t.completed).length;
}

// Enter key support
document.getElementById("taskInput").addEventListener("keypress", function(e) {
  if (e.key === "Enter") addTask();
});