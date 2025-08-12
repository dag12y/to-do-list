export default class ToDoList {
    constructor() {
        this._list = [];
    }
    getList() {
        return this._list;
    }
    clearList() {
        return (this._list = []);
    }
    addItemToList(itemObj) {
        this._list.push(itemObj);
    }
    removeItemFromList(id) {
        this._list = this._list.filter((item) => item.getId() !== parseInt(id));
    }
}
