export const ui = {
    titleInput: document.querySelector("#title"),
    bodyInput: document.querySelector("#body"),
    statusDiv: document.querySelector("#status"),

    fillForm(data) {
        this.titleInput.value = data.title;
        this.bodyInput.value = data.body;
    },

    getFormData() {
        return {
            id: 1,
            userId: 1,
            title: this.titleInput.value,
            body: this.bodyInput.value
        };
    },

    showMessage(text, isError = false) {
        this.statusDiv.textContent = text;
        this.statusDiv.className = isError ? "error" : "success";
    }
};