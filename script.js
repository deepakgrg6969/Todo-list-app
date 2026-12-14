//Get references to the HTML elements
const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const clearAllBtn = document.getElementById("clearAllBtn");

//Save tasks to browser storage
function saveTasks() {
    localStorage.setItem("tasks", taskList.innerHTML);
}

//Load tasks from the browser storage
function loadTasks() {
    const savedTasks = localStorage.getItem("tasks");

    if (savedTasks) {
        taskList.innerHTML = savedTasks;
    }
}

//Show or hide the clear All button
function toggleClearAll() {
    if (taskList.children.length > 0) {
        clearAllBtn.style.display = "inline";
    }  else {
        clearAllBtn.style.display = "none";
    }
}

// Add a new task when the button is clicked
addBtn.addEventListener("click", () => {

    //Get the user's input and remove extra spaces
    const taskText = taskInput.value.trim();

    //Stop if the input is empty
    if (taskText === "") {
        alert("Please enter a task");
        return;
    }


    // Create a new list item for the task
    const li = document.createElement("li");
    li.className = "task-item";

    // Add the task content and action buttons
    li.innerHTML = `
        <div class="task-info">               
            <input type="checkbox" class="complete-checkbox">
            <span></span>
        </div>
        <div class="task-actions">
            <button class="edit-btn" aria-label="Edit task"><i class="fa-regular fa-pen-to-square fa-xl"></i></button>
             <button class="delete-btn" aria-label="Delete task"><i class="fa-solid fa-xmark fa-xl"></i></button>
        </div>
    `;

    //Add the task to the span element
    li.querySelector("span").textContent = taskText;

    //Add the task to the list
    taskList.appendChild(li);

    saveTasks();
    toggleClearAll();

    /// Clear the input and keep the cursor ready for the next task
    taskInput.value = "";
    taskInput.focus();

});

//Handle Edit and Delete button clicks
taskList.addEventListener("click", (e) => {

    //Delete task
    if (e.target.closest(".delete-btn")) {
        e.target.closest(".task-item").remove();

        saveTasks();
        toggleClearAll();
    }

    //Edit task
    else if (e.target.closest(".edit-btn")) {

        const taskItem = e.target.closest(".task-item");
        const taskText = taskItem.querySelector("span").textContent;

        //Put the task text back into the input field
        taskInput.value = taskText;

        //Focus the input box
        taskInput.focus();

        //remove the old task
        taskItem.remove();

        saveTasks();
        toggleClearAll();
    }
});

//Allow enter key to add the task
taskInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        addBtn.click();
    }
});

// Handle checkbox changes
taskList.addEventListener("change", (e) => {

    if (e.target.classList.contains("complete-checkbox")) {

        const taskItem = e.target.closest(".task-item");

        // Add or remove the completed class
        taskItem.classList.toggle("completed");

        saveTasks();
    }
});


//Filter Section
const allBtn = document.getElementById("allBtn");
const activeBtn = document.getElementById("activeBtn");
const completedBtn = document.getElementById("completedBtn");

//Function to filter tasks (All, Active, or Completed)
function filterTasks(filter) {
    const tasks = document.querySelectorAll(".task-item");

    //Check each task one by one
    tasks.forEach((task) => {

        //check if the task is completed
        const isCompleted = task.classList.contains("completed");

        //If the filter is "all", then shows every task
        if (filter === "all") {
            task.style.display = "flex";
        }

        //If the filter is "active", then shows only unfinished tasks
        else if (filter === "active") {
            task.style.display = isCompleted ? "none" : "flex";
        }

        //If the filter is "completed" then shows only the finished tasks
        else if (filter === "completed") {
            task.style.display = isCompleted ? "flex" : "none";
        }
    });

};

//When the All button is clicked, then shows all tasks
allBtn.addEventListener("click", () => {
    filterTasks("all");
});

//When the Active button is clicked, then shows unfinished
activeBtn.addEventListener("click", () => {
    filterTasks("active");
});

//When the Completed button is clicked, then shows finished tasks
completedBtn.addEventListener("click", () => {
    filterTasks("completed");
});

//Get all filter buttons from the HTML
const filterButtons = document.querySelectorAll(".filter-btn");

//Add a click event to each filter button
filterButtons.forEach((button) => {

    button.addEventListener("click", () => {

        //Remove the "active" class from all filter buttons
        filterButtons.forEach((btn) => {
            btn.classList.remove("active");
        });

        //Add the "active" class to the clicked button
        button.classList.add("active");
    });

});


   // Clear all the task at once
    clearAllBtn.addEventListener("click", () => {
            taskList.innerHTML = "";

            saveTasks();
            toggleClearAll();
    });



loadTasks();
toggleClearAll();