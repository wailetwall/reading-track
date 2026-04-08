et tasks = [];

function addTask() {
  const text = document.getElementById("taskInput").value;
  const link = document.getElementById("linkInput").value;
  const color = document.getElementById("colorInput").value;
  const fileInput = document.getElementById("imageInput");
  let image = "";

  if (fileInput.files[0]) {
    const reader = new FileReader();
    reader.onload = function(e) {
      image = e.target.result;
      saveTask(text, link, color, image);
    };
    reader.readAsDataURL(fileInput.files[0]);
  } else {
    saveTask(text, link, color, image);
  }
}

function saveTask(text, link, color, image) {
  if (!text) return;
  tasks.push({ text, link, color, image });
  renderTasks();
  clearInputs();
}

function renderTasks() {
  const list = document.getElementById("taskList");
  list.innerHTML = "";

  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.className = "task";

    const title = document.createElement("div");
    title.textContent = task.text;
    title.style.color = task.color;

    li.appendChild(title);

    if (task.link) {
      const a = document.createElement("a");
      a.href = task.link;
      a.textContent = "🔗 Открыть ссылку";
      a.target = "_blank";
      li.appendChild(a);
    }

    if (task.image) {
      const img = document.createElement("img");
      img.src = task.image;
      li.appendChild(img);
    }

    list.appendChild(li);
  });
}

function clearInputs() {
  document.getElementById("taskInput").value = "";
  document.getElementById("linkInput").value = "";
  document.getElementById("imageInput").value = "";
}