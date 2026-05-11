let taskList = document.getElementById("taskList");

// Load saved tasks
window.onload = function () {

    let savedTasks =
    localStorage.getItem("tasks");

    if (savedTasks) {
        taskList.innerHTML = savedTasks;
    }
};

// Save tasks
function saveTasks() {

    localStorage.setItem(
        "tasks",
        taskList.innerHTML
    );
}

// Add Task
function addTask() {

    let taskInput =
    document.getElementById("taskInput");

    let taskDate =
    document.getElementById("taskDate");

    let taskText =
    taskInput.value.trim();

    if (taskText === "") {
        alert("Enter a task");
        return;
    }

    let li =
    document.createElement("li");

    li.innerHTML = `
        <div>
            <span>${taskText}</span>
            <br>
            <small>
            📅 ${taskDate.value || "No Date"}
            </small>
        </div>

        <div class="task-buttons">

            <button onclick="completeTask(this)">
            ✔
            </button>

            <button onclick="editTask(this)">
            ✏
            </button>

            <button onclick="deleteTask(this)">
            ❌
            </button>

        </div>
    `;

    taskList.appendChild(li);

    taskInput.value = "";
    taskDate.value = "";

    saveTasks();
}

// Delete Task
function deleteTask(button) {

    button.parentElement.parentElement.remove();

    saveTasks();
}

// Complete Task
function completeTask(button) {

    let li =
    button.parentElement.parentElement;

    li.classList.toggle("completed");

    saveTasks();
}

// Edit Task
function editTask(button) {

    let li =
    button.parentElement.parentElement;

    let span =
    li.querySelector("span");

    let newTask =
    prompt("Edit task", span.innerText);

    if (
        newTask !== null &&
        newTask.trim() !== ""
    ) {
        span.innerText = newTask;

        saveTasks();
    }
}

// Search Tasks
function searchTask() {

    let input =
    document.getElementById("search")
    .value.toLowerCase();

    let tasks =
    document.querySelectorAll("li");

    tasks.forEach(task => {

        let text =
        task.innerText.toLowerCase();

        if (text.includes(input)) {
            task.style.display = "flex";
        }

        else {
            task.style.display = "none";
        }
    });
}

// Dark Mode
function toggleDarkMode() {

    document.body.classList.toggle(
        "dark-mode"
    );
}