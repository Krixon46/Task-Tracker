console.log("JS loaded");

const form = document.getElementById("TODO-FORM");
const taskList = document.getElementById("taskList");
const msg = document.querySelector(".msg");

let idcounter = 1;

// state
const [getTodos, setTodos] = createState([], renderTasks);

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("taskName").value;
    const priority = document.querySelector('input[name="priorityType"]:checked')?.value;
    const completed = document.querySelector('input[name="status"]:checked')?.value;

    if (!name || !priority || !completed) {
        msg.textContent = "Please fill all fields";
        return;
    }

    const newTask = {
        id: idcounter++,
        name,
        priority,
        completed
    };

    setTodos([...getTodos(), newTask]);

    form.reset();
});

function renderTasks(tasks) {
    taskList.innerHTML = "";

    tasks.forEach(task => {
        const li = document.createElement("li");

        li.innerHTML = `
            ${task.id} || ${task.name} || ${task.priority} || ${task.completed}
            <button class="edit-btn" data-id="${task.id}">Edit</button>
            <button class="delete-btn" data-id="${task.id}">Delete</button>
        `;

        taskList.appendChild(li);
    });
}

taskList.addEventListener("click", function (e) {
    const id = Number(e.target.dataset.id);

    if (e.target.classList.contains("delete-btn")) {
        const updated = getTodos().filter(task => task.id !== id);
        setTodos(updated);
    }

    if (e.target.classList.contains("edit-btn")) {
        const updated = getTodos().map(task => {
            if (task.id === id) {
                return {
                    ...task,
                    name: prompt("New Name", task.name) || task.name,
                    priority: prompt("New Priority", task.priority) || task.priority,
                    completed: prompt("New Status", task.completed) || task.completed
                };
            }
            return task;
        });

        setTodos(updated);
    }
});