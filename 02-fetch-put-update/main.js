import { postApi } from './apiService.js';
import { ui } from './uiController.js';

async function init() {
    try {
        const data = await postApi.getPost();
        ui.fillForm(data);
    } catch (err) {
        ui.showMessage(err.message, true);
    }
}

document.querySelector("#post-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    ui.showMessage("Updating...");

    try {
        const updatedData = ui.getFormData();
        const result = await postApi.updatePost(updatedData);
        
        console.log("Success result:", result);
        ui.showMessage("Successfully updated!");
    } catch (err) {
        ui.showMessage(err.message, true);
    }
});

init();