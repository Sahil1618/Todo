let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

const list = document.getElementById("list");
const taskInput = document.getElementById("taskInput");
const progress = document.getElementById("progress");
const addSound = document.getElementById("addSound");
const doneSound = document.getElementById("doneSound");
const themeToggle = document.getElementById("themeToggle");
const yearEl = document.getElementById("year");

function save() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
  updateProgress();
}

function render() {
  list.innerHTML = "";

  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    if (task.done) li.classList.add("completed");
    li.draggable = true;

    const span = document.createElement("span");
    span.textContent = task.text;
    span.onclick = () => toggleDone(index);

    const actions = document.createElement("div");
    actions.className = "actions";

    // Edit button
    const editBtn = document.createElement("button");
    editBtn.innerHTML = `
      <svg viewBox="0 0 24 24">
        <path d="M12 20h9" />
        <path d="M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4 12.5-12.5z" />
      </svg>`;
    editBtn.onclick = () => editTask(span, index);

    // Delete button
    const delBtn = document.createElement("button");
    delBtn.innerHTML = `
      <svg viewBox="0 0 24 24">
        <path d="M3 6h18" />
        <path d="M8 6V4h8v2" />
        <path d="M19 6l-1 14H6L5 6" />
      </svg>`;
    delBtn.onclick = () => deleteTask(index);

    actions.append(editBtn, delBtn);
    li.append(span, actions);
    list.appendChild(li);

    // Drag & Drop
    li.addEventListener("dragstart", (e) =>
      e.dataTransfer.setData("index", index)
    );
    li.addEventListener("dragover", (e) => e.preventDefault());
    li.addEventListener("drop", (e) => {
      const from = e.dataTransfer.getData("index");
      swapTasks(from, index);
    });
  });

  save();
}

function addTask() {
  const text = taskInput.value.trim();
  if (!text) return;

  tasks.push({ text, done: false });
  addSound.play();
  taskInput.value = "";
  render();
}

function toggleDone(index) {
  tasks[index].done = !tasks[index].done;
  doneSound.play();
  render();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  render();
}

function editTask(span, index) {
  const input = document.createElement("input");
  input.value = span.textContent;
  span.replaceWith(input);
  input.focus();

  input.onblur = () => {
    tasks[index].text = input.value.trim() || tasks[index].text;
    render();
  };

  input.onkeydown = (e) => {
    if (e.key === "Enter") input.blur();
  };
}

function swapTasks(a, b) {
  [tasks[a], tasks[b]] = [tasks[b], tasks[a]];
  render();
}

function updateProgress() {
  const done = tasks.filter((t) => t.done).length;
  progress.style.width = tasks.length
    ? (done / tasks.length) * 100 + "%"
    : "0%";
}

function updateThemeIcon() {
  themeToggle.innerHTML = document.body.classList.contains("light")
    ? `<svg viewBox="0 0 24 24">
         <circle cx="12" cy="12" r="5" />
         <path d="M12 1v2M12 21v2M4.2 4.2l1.4 1.4
                  M18.4 18.4l1.4 1.4M1 12h2M21 12h2
                  M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4"/>
       </svg>`
    : `<svg viewBox="0 0 24 24">
         <path d="M21 12.8A9 9 0 1111.2 3
                  7 7 0 0021 12.8z"/>
       </svg>`;
}

function toggleTheme() {
  document.body.classList.toggle("light");
  updateThemeIcon();
}

taskInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") addTask();
});

// Footer year
yearEl.textContent = new Date().getFullYear();

updateThemeIcon();
render();
