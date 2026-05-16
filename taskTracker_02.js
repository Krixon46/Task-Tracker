console.log("JS loaded");

/**
 * --- DOM Element References (Update 02) ---
 * We select the elements we need to interact with. 
 * The welcomeScreen and mainApp are the two main "views" of our application.
 */
const welcomeScreen = document.getElementById("welcome-screen");
const mainApp = document.getElementById("main-app");
const startBtn = document.getElementById("start-btn");
const userNameInput = document.getElementById("userName");
const mainHeader = document.getElementById("main-header");

const form = document.getElementById("TODO-FORM");
const taskList = document.getElementById("taskList");
const msg = document.querySelector(".msg");

let idcounter = 1;

/**
 * --- Update 02: Welcome Screen Logic ---
 * Concept: Conditional Display Logic (Single Page Navigation)
 * 
 * Instead of creating a separate HTML file, we use CSS and JS to 
 * show/hide different sections of the same page. This provides 
 * a much smoother "Instant" feel for the user.
 */
startBtn.addEventListener("click", () => {
    const userName = userNameInput.value.trim();
    
    // Concept: Input Validation
    // We check if the user actually typed something. If not, we stop them.
    if (userName === "") {
        alert("Please enter your name to continue!");
        return;
    }

    /**
     * Concept: Dynamic Content Injection
     * We use a "Template Literal" (the backticks ``) to create a personalized string.
     * This updates the generic "Task Tracker" heading with the user's actual name.
     */
    mainHeader.textContent = `${userName}'s Task Tracker`;
    
    /**
     * Concept: UI State Transition
     * We change the .style.display property of our sections.
     * 'none' hides the element completely.
     * 'block' (or leaving it empty for default) makes it visible.
     */
    welcomeScreen.style.display = "none";
    mainApp.style.display = "block";
    
    console.log(`Welcome, ${userName}! Transitioning to Task Manager.`);
});

/**
 * --- Custom State Management (Integrated from reactPart.js) ---
 * Concept: Encapsulation & Reactivity
 * We encapsulate our state variable and provide a setter function that
 * automatically triggers a re-render when the state changes.
 */
function createState(initialValue, renderFn) {
    let state = initialValue;

    function getState() {
        return state;
    }

    function setState(newValue) {
        state = newValue;
        renderFn(state); // auto DOM update
    }

    return [getState, setState];
}

// state management using the custom createState function
const [getTodos, setTodos] = createState([], renderTasks);

/**
 * --- Task Management Logic ---
 * This handles the addition of new tasks to our state.
 */
form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("taskName").value;
    const priority = document.querySelector('input[name="priorityType"]:checked')?.value;
    // New tasks are "not completed" by default
    const completed = "not completed";

    if (!name || !priority) {
        msg.textContent = "Please fill all fields";
        return;
    }

    const newTask = {
        id: idcounter++,
        name,
        priority,
        completed
    };

    // Update the state with the new task
    setTodos([...getTodos(), newTask]);

    form.reset();
});

/**
 * --- Rendering Logic ---
 * This function is called every time the state changes.
 * It builds the HTML for the task list dynamically.
 */
function renderTasks(tasks) {
    taskList.innerHTML = "";

    tasks.forEach(task => {
        const li = document.createElement("li");
        li.className = "task-card";

        // Concept: Dynamic Class Names
        // We format the status string to match our CSS classes (e.g., "not completed" -> "not-completed")
        const statusClass = task.completed.replace(' ', '-').toLowerCase();
        const isChecked = task.completed === "completed" ? "checked" : "";

        li.innerHTML = `
            <div class="task-header">
                <div class="task-title-group">
                    <input type="checkbox" class="status-checkbox" data-id="${task.id}" ${isChecked}>
                    <div class="task-title ${statusClass === 'completed' ? 'text-strikethrough' : ''}">${task.name}</div>
                </div>
                <div class="task-badges">
                    <span class="badge priority-${task.priority}">${task.priority}</span>
                    <span class="badge status-${statusClass}">${task.completed}</span>
                </div>
            </div>
            <div class="task-actions">
                <button class="action-btn edit-btn" data-id="${task.id}">Edit</button>
                <button class="action-btn delete-btn" data-id="${task.id}">Delete</button>
            </div>
        `;

        taskList.appendChild(li);
    });
}

/**
 * --- Event Delegation ---
 * Concept: Instead of adding listeners to every single button (which is slow),
 * we add one listener to the parent (taskList) and check what was clicked.
 */
taskList.addEventListener("click", function (e) {
    const id = Number(e.target.dataset.id);

    // Handle Delete
    if (e.target.classList.contains("delete-btn")) {
        const updated = getTodos().filter(task => task.id !== id);
        setTodos(updated);
    }

    // Handle Edit
    if (e.target.classList.contains("edit-btn")) {
        const updated = getTodos().map(task => {
            if (task.id === id) {
                return {
                    ...task,
                    name: prompt("New Name", task.name) || task.name,
                    priority: prompt("New Priority", task.priority) || task.priority
                };
            }
            return task;
        });

        setTodos(updated);
    }
});

/**
 * --- Status Checkbox Logic ---
 * Listen for 'change' events on the taskList for the checkboxes.
 */
taskList.addEventListener("change", function (e) {
    if (e.target.classList.contains("status-checkbox")) {
        const id = Number(e.target.dataset.id);
        const isChecked = e.target.checked;
        
        const updated = getTodos().map(task => {
            if (task.id === id) {
                return {
                    ...task,
                    completed: isChecked ? "completed" : "not completed"
                };
            }
            return task;
        });

        setTodos(updated);
    }
});
