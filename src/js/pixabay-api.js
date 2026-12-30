import axios from 'axios';
//API KEY
const API_KEY = '59411258-a8f587c6542fca1f39a4ef792';
const BASE_URL = 'https://pixabay.com/api/лошл';

export function getImagesByQuery(query) {
    return axios.get(BASE_URL, {
        params: {
            key: API_KEY,
            q: query,
            image_type: 'photo',
            orientation: 'horizontal',
            safesearch: true,
        }
    }).then((response) => response.data)
}