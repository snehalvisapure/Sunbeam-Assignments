let tasks=[];

function addTask(){
    let input = document.getElementById("taskInput");

    let task= input.value.trim();

    if(task=== ""){
        alert("please enter a task");
        return;
    }

    tasks.push({
        name:task,
        completed: false
    });

    input.value = "";

    displayTasks();
}

function displayTasks() {

    let taskList = document.getElementById("taskList");

    taskList.innerHTML = "";

    let completedCount = 0;

    tasks.forEach((task, index) => {

        let li = document.createElement("li");

        let checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;

        checkbox.onclick = function() {
            tasks[index].completed = checkbox.checked;
            displayTasks();
        };

        let span = document.createElement("span");
        span.innerHTML = task.name;

        if (task.completed) {
            span.classList.add("completed");
            completedCount++;
        }

        let deleteBtn = document.createElement("button");
        deleteBtn.innerHTML = "🗑";
        deleteBtn.onclick = function() {
            tasks.splice(index, 1);
            displayTasks();
        };

        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(deleteBtn);

        taskList.appendChild(li);

    });

    document.getElementById("total").innerHTML = tasks.length;

    document.getElementById("completed").innerHTML = completedCount;
}



