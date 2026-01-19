const output = document.querySelector("#output");

export const renderData = (data) => {
    output.style.color = "black";
    output.innerHTML = `
        <br><strong>ID:</strong> ${data.id}
        <br><strong>User ID:</strong> ${data.userId}
        <br><strong>Title:</strong> ${data.title}
        <br><strong>Completed:</strong> ${data.completed}
    `;
};

export const renderError = (message) => {
    output.style.color = "red";
    output.innerHTML = `<br><strong>Error:</strong> ${message}`;
};