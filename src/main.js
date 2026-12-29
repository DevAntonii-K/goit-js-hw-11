import { getImagesByQuery } from "./js/pixabay-api";
import iziToast from "izitoast";
import "izitoast/dist/css/iziToast.min.css";
import { clearGallery, createGallery, hideLoader, showLoader } from "./js/render-functions";


const form = document.querySelector('.form');

//EVENT LISTENERS

form.addEventListener('submit', submitFn)
function submitFn(e) {
    e.preventDefault();
    //show loader
    showLoader();
    //reset list
    clearGallery();
    //Беремо значення із поля;
    const inputValue = e.currentTarget.elements['search-text'].value.trim();
    if (inputValue === '') {
        return;
    }
    //За сабмітом потрібно викликати функцію http запиту з аргументом inputValue;
    getImagesByQuery(inputValue)
        .then((response) => {
            if (response.data.hits.length === 0) {
                hideLoader();
                iziToast.show({
                    message: 'Sorry, there are no images matching your search query. Please try again!',
                    messageSize: '16px',
                    color: 'red',
                    close: true,
                });
                return;
            }
            createGallery(response.data.hits);
            hideLoader();
        })
        .catch((error) => {
            console.log(error);
        })
    //ресет поля;
    e.currentTarget.reset()
}

