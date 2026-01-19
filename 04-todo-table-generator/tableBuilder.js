export const buildTable = (data) => {
    let html = `
        <table>
            <thead>
                <tr>
                    <th>ID</th>
                    <th>User ID</th>
                    <th>Title</th>
                    <th>Status</th>
                </tr>
            </thead>
            <tbody>
    `;

    data.forEach(item => {
        const statusText = item.completed ? "Completed" : "In Progress";
        const statusClass = item.completed ? "completed" : "pending";

        html += `
            <tr>
                <td>${item.id}</td>
                <td>${item.userId}</td>
                <td>${item.title}</td>
                <td class="${statusClass}">${statusText}</td>
            </tr>
        `;
    });

    html += `</tbody></table>`;
    return html;
};