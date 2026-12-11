const tasks = [
  { id: 1, text: "Learn JavaScript", completed: false },
  { id: 2, text: "Practice HTML", completed: true },
  { id: 3, text: "Build Smart TO-DO App", completed: false },
];

console.table(tasks);

tasks.push({ id: 4, text: "Practice JavaScript Arrays", completed: false });

console.table(tasks);

const taskList = document.getElementById("taskList");
const listItem = document.createElement("li");
// listItem.textContent="Learn JavaScript";
// taskList.append(listItem);

function renderTasks() {
  taskList.innerHTML="";
  tasks.forEach((task) => {
    const taskItem = document.createElement("li");
    taskItem.textContent = task.text;
    taskList.append(taskItem);
  });
}

renderTasks();

// add tasks through the HTML form

const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");

taskForm.addEventListener("submit", function(event) {
  event.preventDefault();

  const taskText = taskInput.value.trim();
  if (taskText === "") {
    return;
  }

  tasks.push({
    id: Date.now(),
    text: taskText,
    completed: false
  });

  taskInput.value = "";
  renderTasks();
});

