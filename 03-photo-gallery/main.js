import { fetchPhotos } from './galleryService.js';

const galleryContainer = document.querySelector("#gallery");

async function renderGallery() {
    const photos = await fetchPhotos();

    photos.forEach(photo => {
        const img = document.createElement("img");
        
        img.src = photo.thumbnailUrl;
        img.alt = photo.title;
        img.title = photo.title;

        galleryContainer.append(img);
    });
}

renderGallery();