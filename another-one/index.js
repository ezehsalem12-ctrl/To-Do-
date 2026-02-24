let tasks = [];

const addTask = (taskTitle) => {
  const newTask = {
    title: taskTitle,
    completed: false,
  };

  //add the newTask using spread operator

  tasks = [...tasks, newTask];

  renderTask(tasks);
};

const renderTask = (taskArray) => {
  const ul = document.getElementById("taskList");
  ul.innerHTML = "";

  taskArray.map((task, index) => {
    const li = document.createElement("li");
    li.textContent = task.title + (task.completed ? "✅" : "❌"); //<=tenary operator

    //add toggle complete button
    const toggleBtn = document.createElement("button");
    toggleBtn.textContent = "Toggle";
    toggleBtn.onclick = () => toggleTask(index);

    //add delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "delete";
    deleteBtn.onclick = () => deleteTask(index);

    li.appendChild(toggleBtn);
    li.appendChild(deleteBtn);

    ul.appendChild(li);
  });

  const count = document.getElementById("count");
  count.textContent = taskArray.length;
};

const toggleTask = (index) => {
  tasks[index].completed = !tasks[index].completed;
  renderTask(tasks);
};

const deleteTask = (index) => {
  tasks = tasks.filter((_, i) => i !== index);
  renderTask(tasks);
};

// show All
document
  .getElementById("showAll")
  .addEventListener("click", () => renderTask(tasks));

document.getElementById("showCompleted").addEventListener("click", () => {
  const completedTasks = tasks.filter((task) => task.completed);
  renderTask(completedTasks);
});

document.getElementById("showPending").addEventListener("click", () => {
  const pendingTasks = tasks.filter((task) => !task.completed);
  renderTask(pendingTasks);
});

document.getElementById("addBtn").addEventListener("click", () => {
  const taskInput = document.getElementById("taskInput");

  const taskTitle = taskInput.value;
  if (taskTitle) {
    addTask(taskTitle);

    taskInput.value = "";
  }
});
