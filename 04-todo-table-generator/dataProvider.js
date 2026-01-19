const URL = "https://jsonplaceholder.typicode.com/todos?_limit=20";

export const fetchTodos = async () => {
    const response = await fetch(URL);
    if (!response.ok) throw new Error("Could not load todos");
    return await response.json();
};