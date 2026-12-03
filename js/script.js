const addBtn = document.getElementById("add");
addBtn.addEventListener("click", () => {
    addBtn.classList.add("activeBtn");
    setTimeout(() => {
        addBtn.classList.remove("activeBtn");
    }, 300);
})