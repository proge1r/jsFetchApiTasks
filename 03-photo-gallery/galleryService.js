const URL = "https://jsonplaceholder.typicode.com/photos?_limit=50";

export const fetchPhotos = async () => {
    try {
        const response = await fetch(URL);
        if (!response.ok) throw new Error("Failed to fetch photos");
        return await response.json();
    } catch (error) {
        console.error(error);
        return [];
    }
};