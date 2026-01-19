const URL = "https://jsonplaceholder.typicode.com/posts/1";

export const postApi = {
    async getPost() {
        const response = await fetch(URL);
        if (!response.ok) throw new Error("Could not fetch data");
        return await response.json();
    },

    async updatePost(data) {
        const response = await fetch(URL, {
            method: 'PUT',
            body: JSON.stringify(data),
            headers: {
                'Content-type': 'application/json; charset=UTF-8',
            }
        });
        if (!response.ok) throw new Error("Update failed on server");
        return await response.json();
    }
};