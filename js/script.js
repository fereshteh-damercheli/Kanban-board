const addBtn = document.getElementById("add");
const toDo = document.getElementById("todo");
const input = document.getElementById("inputText");
addBtn.addEventListener("click", () => {
    addBtn.classList.add("activeBtn");
    setTimeout(() => {
        addBtn.classList.remove("activeBtn");
    }, 300);
    const task=document.createElement("div");
    task.classList.add("task");
    toDo.appendChild(task);
    task.setAttribute("draggable", "true");
    console.log(input.value);
    task.textContent=input.value;
})