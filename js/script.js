const addBtn = document.getElementById("add");
const toDo = document.getElementById("todo");
const doing = document.getElementById("doing");
const done = document.getElementById("done");
const input = document.getElementById("inputText");
const inputBox = document.getElementById("input");
addBtn.addEventListener("click", () => {
    addBtn.classList.add("activeBtn");
    setTimeout(() => {
        addBtn.classList.remove("activeBtn");
    }, 200);
    const oldError=document.querySelector(".error");
    if(oldError){
        oldError.remove();
    }
    if (input.value !== "") {

        const task = document.createElement("div");
        task.classList.add("task");
        toDo.appendChild(task);
        task.setAttribute("draggable", "true");
        task.addEventListener("dragstart", () => {
            task.classList.add("dragging");
        })
        task.addEventListener("dragend", () => {
            task.classList.remove("dragging");
        })
        task.textContent = input.value;
        let deleteBtn = document.createElement("button");
        deleteBtn.classList.add("delete");
        deleteBtn.textContent = "X";
        task.appendChild(deleteBtn);
        input.value = "";
        deleteBtn.addEventListener("click", () => {
            task.remove();
        })
    } else {

        let emptyError = document.createElement("label");
        emptyError.innerText = "there is no task to add.";
        emptyError.htmlFor = "inputText";
        emptyError.classList.add("error");
        inputBox.appendChild(emptyError);


    }

})

const boards = [toDo, doing, done];
boards.forEach(board => {
    board.addEventListener("dragover", (e) => {
        e.preventDefault();
    })
    board.addEventListener("drop", (e) => {
        const dragging = document.querySelector(".dragging");
        if (dragging.parentNode !== board) {
            board.appendChild(dragging);
        }

    })

})
