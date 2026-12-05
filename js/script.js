const addBtn = document.getElementById("add");
const toDo = document.getElementById("todo");
const doing = document.getElementById("doing");
const done = document.getElementById("done");
const input = document.getElementById("inputText");
const inputBox=document.getElementById("input");
addBtn.addEventListener("click", () => {
    addBtn.classList.add("activeBtn");
    setTimeout(() => {
        addBtn.classList.remove("activeBtn");
    }, 200);
    if (input.value !== "") {

    const task=document.createElement("div");
    task.classList.add("task");
    toDo.appendChild(task);
    task.setAttribute("draggable", "true");
    console.log(input.value);
    task.textContent=input.value;
    input.value="";
    }else{
        let emptyError=document.createElement("label");
        emptyError.innerText="there is no task to add.";
        emptyError.htmlFor="inputText";
        emptyError.classList.add("error");
        inputBox.appendChild(emptyError);
    }
})