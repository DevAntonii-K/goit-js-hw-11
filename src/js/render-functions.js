import GLightbox from 'glightbox';
import "glightbox/dist/css/glightbox.min.css"

const list = document.querySelector('.gallery');
const loader = document.querySelector('.loader');
const lightbox = GLightbox({
    touchNavigation: true,
    loop: true,
    autoplayVideos: true
});


export function createGallery(images) {
    const markup = images.map(({webformatURL, largeImageURL, tags, likes, views, comments, downloads}) => {
        return `
                <li class='list-item'>
                    <a class='glightbox' href="${largeImageURL}" data-description="${tags}">
                        <img class='list-image' src="${webformatURL}" alt="${tags}">
                        <div class='text-container'>
                            <p class='list-label'>
                                Likes
                                <span class='list-text'>${likes}</span>
                            </p>
                            <p class='list-label'>
                                Views
                                <span class='list-text'>${views}</span>
                            </p>
                            <p class='list-label'>
                                Comments
                                <span class='list-text'>${comments}</span>
                            </p>
                            <p class='list-label'>
                                Downloads
                                <span class='list-text'>${downloads}</span>
                            </p>
                        </div>
                    </a>
                </li>`
    })
    .join('');
    list.innerHTML = markup;
    lightbox.reload();
}

export function clearGallery() {
    list.innerHTML = '';
}

export function showLoader() {
    loader.classList.remove('hidden');
}

export function hideLoader() {
    loader.classList.add('hidden')
}