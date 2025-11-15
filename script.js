let addBtn = document.getElementById("addBtn");
let taskInput = document.getElementById("taskInput");
let taskList = document.getElementById("taskList");

addBtn.addEventListener("click", function () {
    let taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please write a task!");
        return;
    }

    // Create list item
    let li = document.createElement("li");
    li.textContent = taskText;

    // Create remove button with PNG icon
    let removeBtn = document.createElement("button");
    removeBtn.classList.add("remove-btn");

    removeBtn.innerHTML = '<img src="delete.png" class="icon">';

    // Remove item on click
    removeBtn.addEventListener("click", function () {
        li.remove();
    });

    // Add remove button to li
    li.appendChild(removeBtn);
    taskList.appendChild(li);

    // clear input
    taskInput.value = "";
});
