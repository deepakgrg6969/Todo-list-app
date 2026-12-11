//this is for connecting the HTML elements with JavaScript
const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

// Adding a click event
addBtn.addEventListener("click", () => {

    //This line is responsible for getting the text entered by the user
    const taskText = taskInput.value.trim();    //.value gets the text entered inside the input field and .trim() removes the unnecessary spaces from the beginning and end of the text


    //this line is for checking the task is empty or not
    if (taskText === "") {
        alert("Please enter a task");  //if the inputbox in empty then the sentence inside the alert appears on the screen
        return;
    }

    // Creating innerHTML in javaScript
    const li = document.createElement("li");
    li.className = "task-item";

    //this treats the user's input as plain text instead of HTML
    const span = document.createElement("span");
    span.textContent = taskText;

    // creating the task text section through javascript
    li.innerHTML = `
        <div class="task-info">               
            <input type="checkbox" class="complete-checkbox">
            <span>${taskText}</span>
        </div>
        <div class="task-actions">
            <button class="edit-btn" aria-label="Edit task"><i class="fa-regular fa-pen-to-square fa-xl"></i></button>
             <button class="delete-btn" aria-label="Delete task"><i class="fa-solid fa-xmark fa-xl"></i></button>
        </div>
    `;

    //this adds the newly created task appear on the webpage
    taskList.appendChild(li);

    //After successfully adding the task, this line clears the input field
    taskInput.value = "";
});

