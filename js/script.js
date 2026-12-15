// get element in js
const addBtn = document.getElementById("add");
const toDo = document.getElementById("todo");
const doing = document.getElementById("doing");
const done = document.getElementById("done");
const input = document.getElementById("inputText");
const inputBox = document.getElementById("input");

// create add button for add tasks

addBtn.addEventListener("click", () => {
    addBtn.classList.add("activeBtn");
    setTimeout(() => {
        addBtn.classList.remove("activeBtn");
    }, 200);
    const oldError = document.querySelector(".error");
    if (oldError) {
        oldError.remove();
    }
    if (input.value !== "") {
        createTask(input.value, toDo);
        saveTasks();

    } else {
        // create a warning text for prevent of add empty task
        let emptyError = document.createElement("label");
        emptyError.innerText = "there is no task to add.";
        emptyError.htmlFor = "inputText";
        emptyError.classList.add("error");
        inputBox.appendChild(emptyError);


    }

})

// handle drag and drop in app
const boards = [toDo, doing, done];
boards.forEach(board => {
    board.addEventListener("dragover", (e) => {
        e.preventDefault();
        board.classList.add("activeBoard");

    })
    board.addEventListener("dragleave", (e) => {
        board.classList.remove("activeBoard");
    })
    board.addEventListener("drop", (e) => {
        const dragging = document.querySelector(".dragging");
        if (dragging.parentNode !== board) {
            board.appendChild(dragging);
        }

    })

})
//create new task function
function createTask(text, board) {
    const task = document.createElement("div");
    task.classList.add("task");
    board.appendChild(task);
    task.setAttribute("draggable", "true");
    task.addEventListener("dragstart", () => {
        task.classList.add("dragging");
    })
    task.addEventListener("dragend", () => {
        task.classList.remove("dragging");
        saveTasks();

    })
    task.textContent = text;
    let deleteBtn = document.createElement("button");
    deleteBtn.classList.add("delete");
    deleteBtn.textContent = "X";
    task.appendChild(deleteBtn);
    input.value = "";
    deleteBtn.addEventListener("click", () => {
        task.remove();
        saveTasks();
    })
}
input.addEventListener("keydown",(e)=>{
if(e.key==="Enter") {
    addBtn.click();
}
})


//get tasks for save
let getTexts = (board) => {
    const texts = [];
    const tasks = board.querySelectorAll(".task");
    tasks.forEach(task => {
        texts.push(task.firstChild.textContent);
    });
    return texts;
}
// save gotten tasks
let saveTasks = () => {
    localStorage.setItem("todo", JSON.stringify(getTexts(toDo)));
    localStorage.setItem("doing", JSON.stringify(getTexts(doing)));
    localStorage.setItem("done", JSON.stringify(getTexts(done)));
}
let loadBoard = (key, board) => {
    const saved = localStorage.getItem(key);
    if (saved === null) {
        return;
    }
    const texts=JSON.parse(saved);
    texts.forEach(text => {
        createTask(text,board);
    });
}
// reload saved tasks on browser
let loadTasks = () => {
    loadBoard("todo",toDo);
    loadBoard("doing",doing);
    loadBoard("done",done);
}
loadTasks();
