//Get references to the HTML elements
const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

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

    /// Clear the input and keep the cursor ready for the next task
    taskInput.value = "";
    taskInput.focus();

});

//Handle Edit and Delete button clicks
taskList.addEventListener("click", (e) => {

    //Delete task
    if (e.target.closest(".delete-btn")) {
        e.target.closest(".task-item").remove();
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
    }
});
