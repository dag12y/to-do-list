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

    const clearItems = document.querySelector("#clearItems");
    clearItems.addEventListener("click", (e) => {
        const list=toDoList.getList();
        if(list.length){
            const confirmed=confirm("Are you sure you want to clear all the list ?")
            if(confirmed){
                toDoList.clearList();
                updatePersistentData(toDoList.getList())
                refreshThepage();
            }
        }
    });

    loadListObject()
    refreshThepage();
}

function refreshThepage() {
    clearListDisplay();
    renderList();
    clearItemEntryField();
    setFocusOnItemEntry();
}

function loadListObject(){
    const storedList = localStorage.getItem("myToDoList");
    if (!storedList) return; 
    const parsedList = JSON.parse(storedList);
    parsedList.forEach((itemObj) => {
        const newToDoItem = createNewItem(itemObj._id, itemObj._item);
        toDoList.addItemToList(newToDoItem);
    });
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
    div.className = "list";
    const check = document.createElement("input");
    check.type = "checkbox";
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
        updatePersistentData(toDoList.getList());
        setTimeout(()=>{refreshThepage()}, 1000);
    });
}

function updatePersistentData(listArray){
    localStorage.setItem('myToDoList',JSON.stringify(listArray));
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
    toDoList.addItemToList(toDoItem);
    updatePersistentData(toDoList.getList())
    refreshThepage();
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
