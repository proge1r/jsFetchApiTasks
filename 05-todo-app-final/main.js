import { Task } from './task.model.js';
import { dataService } from './api.service.js';
import { TasksListView } from './view.js';

const input = document.querySelector("#task-name-input");
const btnAdd = document.querySelector("#add-task-btn");
const listContainer = document.querySelector(".task-list");
const listView = new TasksListView(listContainer);

async function refreshList(onlyNotCompleted = false) {
    try {
        const tasks = await dataService.getAllTasks(onlyNotCompleted);
        listView.render(tasks);
    } catch (e) {
        listContainer.innerHTML = `<p style="color:red">${e.message}</p>`;
    }
}

btnAdd.onclick = async () => {
    const text = input.value.trim();
    if (!text) return alert("Введите текст!");

    btnAdd.disabled = true;
    try {
        const newTask = new Task(text);
        const result = await dataService.add(newTask);
        
        alert("Задача создана! ID: " + result.id);
        input.value = "";
        await refreshList();
    } catch (e) {
        alert("Ошибка: " + e.message);
    } finally {
        btnAdd.disabled = false;
    }
};

document.querySelector("#show-all-btn").onclick = () => refreshList(false);
document.querySelector("#show-not-completed-btn").onclick = () => refreshList(true);

refreshList();