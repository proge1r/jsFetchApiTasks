export const dataService = {
    url: "https://jsonplaceholder.typicode.com/todos",

    async handleResponse(response) {
        if (!response.ok) throw new Error(`Ошибка: ${response.status}`);
        return await response.json();
    },

    async getAllTasks(onlyNotCompleted = false) {
        const query = onlyNotCompleted ? "?completed=false&_limit=10" : "?_limit=10";
        const response = await fetch(this.url + query);
        const json = await this.handleResponse(response);
        return json.map(t => ({ id: t.id, text: t.title, isDone: t.completed }));
    },

    async add(task) {
        const response = await fetch(this.url, {
            method: "POST",
            body: JSON.stringify({ title: task.text, completed: task.isDone }),
            headers: { "Content-type": "application/json" }
        });
        return await this.handleResponse(response);
    },

    async update(task) {
        const response = await fetch(`${this.url}/${task.id}`, {
            method: "PUT",
            body: JSON.stringify({ title: task.text, completed: task.isDone }),
            headers: { "Content-type": "application/json" }
        });
        return await this.handleResponse(response);
    }
};