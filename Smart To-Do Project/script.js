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
    taskList.innerHTML = "";

    tasks.forEach(task => {
        const taskItem = document.createElement("li");

        // Task text
        const taskText = document.createElement("span");
        taskText.textContent = task.text;

        // Complete button
        const completeBtn = document.createElement("button");
        completeBtn.textContent = task.completed ? "Undo" : "Complete";

      completeBtn.addEventListener("click" , function(){
        task.completed=!task.completed;
        renderTasks();
      });

        // Delete button
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";

        deleteBtn.addEventListener("click" ,function(){
          const updatedTasks=tasks.filter(item=>item.id !==task.id);
          tasks.push(...updatedTasks);
        })

        // Completed styling
        if (task.completed) {
            taskText.classList.add("completed");
        }

        // Add elements to task item
        taskItem.append(taskText, completeBtn, deleteBtn);

        // Add task item to webpage
        taskList.append(taskItem);
    });
}


renderTasks();

// add tasks through the HTML form

const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");

taskForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const taskText = taskInput.value.trim();
  if (taskText === "") {
    return;
  }

  tasks.push({
    id: Date.now(),
    text: taskText,
    completed: false,
  });

  taskInput.value = "";
  renderTasks();
});
