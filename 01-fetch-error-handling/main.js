import { fetchData } from './apiHandler.js';
import { renderData, renderError } from './uiManager.js';

const button = document.querySelector("#requestBtn");
const url = "https://jsonplaceholder.typicode.com/todos/100000";

button.addEventListener("click", async () => {
    try {
        const data = await fetchData(url);
        renderData(data);
    } catch (error) {
        renderError(error.message);
    }
});