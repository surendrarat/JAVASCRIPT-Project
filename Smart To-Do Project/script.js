const tasks = [
  { id: 1, text: "Learn JavaScript", completed: false },
  { id: 2, text: "Practice HTML", completed: true },
  { id: 3, text: "Build Smart TO-DO App", completed: false },
];

tasks.push({ id: 4, text: "Practice JavaScript Arrays", completed: false });

const taskList = document.getElementById("taskList");
const taskCount = document.getElementById("taskCount");
// listItem.textContent="Learn JavaScript";
// taskList.append(listItem);


function renderTasks() {
    taskList.innerHTML = "";
taskCount.textContent = `Total tasks: ${tasks.length}`;
    tasks.forEach((task) => {

        const taskItem = document.createElement("li");

        // Task text
        const taskText = document.createElement("span");
        taskText.textContent = task.text;

        // Complete button
        const completeBtn = document.createElement("button");
        completeBtn.textContent = task.completed ? "Undo" : "Complete";

        completeBtn.addEventListener("click", function () {
            task.completed = !task.completed;
            renderTasks();
        });


        // Edit button
        const editBtn=document.createElement("button")
        editBtn.textContent="Edit";

        editBtn.addEventListener("click" ,function() {
          const newText =prompt("Enter updated task:");

          if(newText===null){
            return ;
          }

          const updatedText=newText.trim();

          if(updatedText===""){
            alert("Task cannot be empty!");
            return;
          }

          const selectedTask=tasks.find(function(item) {
            return item.id===task.id;
          });

          if(selectedTask){
            selectedTask.text=updatedText;
          }

          renderTasks();
        });

        // Delete button
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";

      deleteBtn.addEventListener("click", function () {
    const updatedTasks = tasks.filter(
        (item) => item.id !== task.id
    );

    tasks.splice(0, tasks.length, ...updatedTasks);

    renderTasks();
});

        // Completed styling
        if (task.completed) {
            taskText.classList.add("completed");
        }

        // Add elements
        taskItem.append(taskText, completeBtn,editBtn, deleteBtn);
        taskList.append(taskItem);
    });

    const completedTasks=tasks.filter(function(task) {
      return task.completed===true;
    });

    const pendingTasks=tasks.filter(function(task) {
      return task.completed===false;
    });
    taskCount.textContent=`Total: ${tasks.length} | Completed: ${completedTasks.length} | Pending: ${pendingTasks.length}`;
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
