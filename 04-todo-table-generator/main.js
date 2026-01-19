import { fetchTodos } from './dataProvider.js';
import { buildTable } from './tableBuilder.js';

const output = document.querySelector("#table-output");

async function init() {
    try {
        const todos = await fetchTodos();
        output.innerHTML = buildTable(todos);
    } catch (error) {
        output.innerHTML = `<p style="color:red">Error: ${error.message}</p>`;
    }
}

init();