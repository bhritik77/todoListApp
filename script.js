const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const taskInput = document.getElementById("taskInput");

addBtn.addEventListener('click', () => {
    if(taskInput.value == ""){
        alert("please write something");
    }
    else{

        let li = document.createElement("li");
        let span = document.createElement("span");
        let div = document.createElement("div");
        let doneBtn = document.createElement("button");
        let deleteBtn = document.createElement("button");

        span.textContent = taskInput.value;
        doneBtn.textContent = "Done";
        deleteBtn.textContent = "Delete";

        div.appendChild(doneBtn);
        div.appendChild(deleteBtn);
        li.appendChild(span);
        li.appendChild(div);
        taskList.appendChild(li);

        li.classList.add("flex", "items-center", "justify-between", "bg-white", "px-4", "py-2", "rounded-lg", "shadow");
        span.classList.add("text-gray-800");
        div.classList.add("flex", "gap-2");
        doneBtn.classList.add("bg-green-500", "hover:bg-green-600", "text-white", "px-3", "py-1", "rounded-lg", "text-sm");
        deleteBtn.classList.add("bg-red-500", "hover:bg-red-600", "text-white", "px-3", "py-1", "rounded-lg", "text-sm");
    }

    taskInput.value = "";
})