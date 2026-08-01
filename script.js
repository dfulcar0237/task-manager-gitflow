const taskInput = document.getElementById("taskInput");
const addTask = document.getElementById("addTask");
const taskList = document.getElementById("taskList");
const search = document.getElementById("search");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks(filter = "") {

    taskList.innerHTML = "";

    const filtered = tasks.filter(task =>
        task.text.toLowerCase().includes(filter.toLowerCase())
    );

    filtered.forEach((task, index) => {

        const li = document.createElement("li");

        li.innerHTML = `
            <span class="task-text ${task.completed ? "completed" : ""}">
                ${task.text}
            </span>

            <div class="actions">

                <button class="complete" onclick="toggleTask(${index})">
                    ✓
                </button>

                <button class="edit" onclick="editTask(${index})">
                    Edit
                </button>

                <button class="delete" onclick="deleteTask(${index})">
                    Delete
                </button>

            </div>
        `;

        taskList.appendChild(li);

    });

}

addTask.addEventListener("click", () => {

    const text = taskInput.value.trim();

    if (text === "") {
        alert("Please write a task");
        return;
    }

    tasks.push({
        text,
        completed: false
    });

    saveTasks();
    renderTasks();

    taskInput.value = "";

});

function deleteTask(index) {

    tasks.splice(index, 1);

    saveTasks();
    renderTasks();

}

function toggleTask(index) {

    tasks[index].completed = !tasks[index].completed;

    saveTasks();
    renderTasks();

}

function editTask(index) {

    const newText = prompt("Edit task:", tasks[index].text);

    if (newText === null) return;

    if (newText.trim() === "") return;

    tasks[index].text = newText.trim();

    saveTasks();
    renderTasks();

}

search.addEventListener("keyup", () => {

    renderTasks(search.value);

});

renderTasks();