const form = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const addTaskButton = document.getElementById("addTask");
const taskList = document.getElementById("taskList");

const tasksArray = JSON.parse(localStorage.getItem("tasks")) || [];

//Render existing tasks from localStorage
tasksArray.forEach((task) => {
  renderTask(task.text, task.completed);
});
form.addEventListener("submit", function (e) {
  e.preventDefault();
  const taskText = taskInput.value.trim();
  if (taskText !== "") {
    renderTask(taskText, false);
    tasksArray.push({ text: taskText, completed: false });
    updateLocalStorage();
    taskInput.value = "";
  }
});

function renderTask(taskText, completed = false) {
  const listItem = document.createElement("li");
  listItem.textContent = taskText;
  if (completed) {
    listItem.classList.add("completed");
  }
  taskList.appendChild(listItem);
  listItem.addEventListener("click", function () {
    listItem.classList.toggle("completed");
    const taskIndex = tasksArray.findIndex((task) => task.text === taskText);
    tasksArray[taskIndex].completed = !tasksArray[taskIndex].completed;
    updateLocalStorage();
  });
  listItem.addEventListener("contextmenu", function (e) {
    e.preventDefault();
    taskList.removeChild(listItem);
    const taskIndex = tasksArray.findIndex((task) => task.text === taskText);
    if (taskIndex !== -1) {
      tasksArray.splice(taskIndex, 1);
    }

    updateLocalStorage();
  });
}

function updateLocalStorage() {
  localStorage.setItem("tasks", JSON.stringify(tasksArray));
}
