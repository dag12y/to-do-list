import ToDoItem from "./todoitem.js";
import ToDoList from "./todolist.js";

const toDoList = new ToDoList();

document.addEventListener("readystatechange", (event) => {
    if (event.target.readyState === "complete") {
        initApp();
    }
});

function initApp() {
    const itemEntryForm = document.getElementById("itemEntryForm");
    itemEntryForm.addEventListener("submit", (event) => {
        event.preventDefault();
        processSubmission();
    });
    refreshThepage();
}

function refreshThepage() {
    clearListDisplay();
    renderList();
    clearItemEntryField();
    setFocusOnItemEntry();
}

function clearListDisplay() {
    const parentElement = document.querySelector(".listItems");

    deleteContents(parentElement);
}

function deleteContents(parentElement) {
    let child = parentElement.lastElementChild;
    while (child) {
        parentElement.removeChild(child);
        child = parentElement.lastElementChild;
    }
}

function renderList() {
    const list = toDoList.getList();
    list.forEach((item) => {
        buildListItem(item);
    });
}

function buildListItem(item) {
    const div = document.createElement("div");
    div.className="list";
    const check = document.createElement("input");
    check.type="checkbox";
    check.id = item.getId();
    check.tabIndex = 0;
    clickListnerToCheckBox(check);
    const label = document.createElement("label");
    label.htmlFor = item.getId();
    label.textContent = item.getItem();
    div.appendChild(check);
    div.appendChild(label);
    const container = document.querySelector(".listItems");
    container.appendChild(div);
}

function clickListnerToCheckBox(checkbox) {
    checkbox.addEventListener("click", () => {
        toDoList.removeItemFromList(checkbox.id);
        setTimeout(refreshThepage, 1000);
    });
}

function clearItemEntryField() {
    document.querySelector("#newItem").value = "";
}

function setFocusOnItemEntry() {
    document.querySelector("#newItem").focus();
}

function processSubmission() {
    const newEntryText = getNewEntry();
    if (!newEntryText.length) return;
    const nextItemId = calcNextItemId();
    const toDoItem = createNewItem(nextItemId, newEntryText);
    toDoList.addItemToList(toDoItem)
    refreshThepage()
}

function getNewEntry() {
    return document.getElementById("newItem").value.trim();
}

function calcNextItemId() {
    let nextItemId = 1;
    const list = toDoList.getList();
    if (list.length > 0) {
        nextItemId = list[list.length - 1].getId() + 1;
    }
    return nextItemId;
}

function createNewItem(itemId, itemText) {
    const toDo = new ToDoItem();
    toDo.setId(itemId);
    toDo.setItem(itemText);
    return toDo;
}
