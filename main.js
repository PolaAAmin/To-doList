const taskList = JSON.parse(localStorage.getItem("taskList")) || [];

const toDoList = {
    input: document.getElementById("new-task"),
    addButton: document.getElementById("add-task"),
    taskList: document.getElementById("task-list"),
    clearCompletedButton: document.getElementById("clear-completed"),
    clearAllButton: document.getElementById("clear-all"),
};

function sortAlphabetically() {
    taskList.sort((a, b) => a.text.localeCompare(b.text));
    renderTasks();
    saveTasks();
}

function saveTasks() {
    localStorage.setItem("taskList", JSON.stringify(taskList));
}

function renderTasks() {
    toDoList.taskList.innerHTML = "";
    taskList.forEach((task, index) => {
        const taskItem = document.createElement("li");
        const checkbox = document.createElement("input");
        const label = document.createElement("label");
        const deleteButton = document.createElement("button");
        const editButton = document.createElement("button");
        const buttonsContainer = document.createElement("div");

        // Set up checkbox
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;
        checkbox.addEventListener("change", () => {
            task.completed = checkbox.checked;
            sortAlphabetically();
        });

        // Set up label
        label.textContent = task.text;
        if (task.completed) {
            label.style.textDecoration = "line-through";
        }

        // Set up delete Button
        deleteButton.textContent = "Delete";
        deleteButton.addEventListener("click", () => {
            if (confirm(`Are you sure you want to delete the task: "${task.text}"?`)) {
                taskList.splice(index, 1);
                sortAlphabetically();
            }
        });

        // Set up edit Button
        editButton.textContent = "Edit";
        editButton.addEventListener("click", () => {
            const newTaskText = prompt("Edit task:", task.text);
            if (newTaskText !== null) {
                task.text = newTaskText.trim() || task.text;
                sortAlphabetically();
            }
        });

        // Set up task item
        taskItem.appendChild(checkbox);
        taskItem.appendChild(label);
        buttonsContainer.appendChild(editButton);
        buttonsContainer.appendChild(deleteButton);
        taskItem.appendChild(buttonsContainer);
        toDoList.taskList.appendChild(taskItem);
    });
}

function addTask() {
    const taskText = toDoList.input.value.trim();
    if (taskText !== "") {
        taskList.push({ text: taskText, completed: false });
        toDoList.input.value = "";
        sortAlphabetically();
    } else {
        alert("Please enter a task.");
    }
}

function clearCompletedTasks() {
    for (let i = taskList.length - 1; i >= 0; i--) {
        if (taskList[i].completed) {
            taskList.splice(i, 1);
        }
    }
    sortAlphabetically();
}

function clearAllTasks() {
    if (confirm("Are you sure you want to clear all tasks?")) {
        taskList.length = 0;
        sortAlphabetically();
    }
}

toDoList.addButton.addEventListener("click", addTask);
toDoList.input.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        addTask();
    }
});
toDoList.clearCompletedButton.addEventListener("click", clearCompletedTasks);
toDoList.clearAllButton.addEventListener("click", clearAllTasks);


