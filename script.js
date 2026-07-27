const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");
const filterBtns = document.querySelectorAll(".filter-btn");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

// Save tasks to localStorage
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Render tasks
function renderTasks() {
    taskList.innerHTML = "";

    const filteredTasks = tasks.filter(task => {
        if (currentFilter === "active") return !task.completed;
        if (currentFilter === "completed") return task.completed;
        return true;
    });

    // Show message if no tasks
    if (filteredTasks.length === 0) {
        taskList.innerHTML = "<p style='text-align:center;color:gray;'>No tasks found.</p>";
        return;
    }

    filteredTasks.forEach(task => {
        const li = document.createElement("li");
        li.className = "task";

        if (task.completed) {
            li.classList.add("completed");
        }

        li.innerHTML = `
            <span>${task.text}</span>

            <div class="actions">
                <button class="complete-btn">
                    ${task.completed ? "Undo" : "Done"}
                </button>

                <button class="edit-btn">
                    Edit
                </button>

                <button class="delete-btn">
                    Delete
                </button>
            </div>
        `;

        // Complete / Undo
        li.querySelector(".complete-btn").onclick = () => {
            task.completed = !task.completed;
            saveTasks();
            renderTasks();
        };

        // Edit
        li.querySelector(".edit-btn").onclick = () => {
            const newText = prompt("Edit Task", task.text);

            if (newText !== null && newText.trim() !== "") {
                task.text = newText.trim();
                saveTasks();
                renderTasks();
            }
        };

        // Delete
li.querySelector(".delete-btn").onclick = () => {
    tasks = tasks.filter(t => t.id !== task.id);
    saveTasks();
    renderTasks();
};

        taskList.appendChild(li);
    });
}

// Add task
function addTask() {
    const text = taskInput.value.trim();

    if (text === "") {
        alert("Please enter a task.");
        return;
    }

    tasks.push({
    id: Date.now(),
    text: text,
    completed: false
});

    taskInput.value = "";

    saveTasks();
    renderTasks();
}

// Add button
addTaskBtn.onclick = addTask;

// Press Enter to add task
taskInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
        addTask();
    }
});

// Filter buttons
filterBtns.forEach(btn => {
    btn.onclick = () => {
        filterBtns.forEach(button => button.classList.remove("active"));

        btn.classList.add("active");

        currentFilter = btn.dataset.filter;

        renderTasks();
    };
});

// Initial render
renderTasks();