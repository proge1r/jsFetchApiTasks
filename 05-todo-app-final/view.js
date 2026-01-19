import { dataService } from './api.service.js';

export class TaskView {
    constructor(task) {
        this.task = task;
        this.div = null;
    }

    createIn(container) {
        this.div = document.createElement("div");
        this.div.className = `task ${this.task.isDone ? "completed" : ""}`;

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = this.task.isDone;
        
        checkbox.onclick = async () => {
            this.task.isDone = !this.task.isDone;
            this.div.classList.toggle("completed");
            
            try {
                await dataService.update(this.task);
            } catch (e) {
                this.task.isDone = !this.task.isDone;
                this.div.classList.toggle("completed");
                checkbox.checked = this.task.isDone;
                alert("Ошибка сохранения: " + e.message);
            }
        };

        const p = document.createElement("p");
        p.innerText = this.task.text;

        this.div.append(checkbox, p);
        container.append(this.div);
    }
}

export class TasksListView {
    constructor(element) {
        this.element = element;
    }

    render(tasks) {
        this.element.innerHTML = "";
        tasks.forEach(t => new TaskView(t).createIn(this.element));
    }
}