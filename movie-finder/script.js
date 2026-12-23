const searchForm = document.querySelector('#searchForm');
const searchInput = document.querySelector('#searchInput');
const moviesList = document.querySelector('#moviesList');
const statusMessage = document.querySelector('#status');
const API_KEY = `2c042b05`


searchForm.addEventListener('submit', async(e) => {
    e.preventDefault();
    const query = searchInput.value.trim();
    if(query === '') {
         statusMessage.textContent = 'Введите название фильма';
         return
    };
    statusMessage.textContent = 'Ищем' +' ' + query;
    moviesList.textContent = '';
const url = `https://www.omdbapi.com/?apikey=${API_KEY}&s=${encodeURIComponent(query)}`;

try {
    const response = await fetch(url);
    const data = await response.json();

    if(data.Response  === 'False') {
        statusMessage.textContent = data.Error;
        return
    }
    const movies = data.Search;
    const firstMovie = movies[0];
    
    function renderMovieCard(movie) {
    const card = document.createElement('article');
    card.classList.add('movie-card');
    const title = document.createElement('h2');
    title.classList.add('movie-title')
    title.textContent = movie.Title;
    
    const year = document.createElement('p')
    year.textContent = movie.Year;
    
    const poster = document.createElement('img');
    poster.classList.add('movie-poster');

    poster.addEventListener('error', ()=>{
        const placeholder = document.createElement('div');
        placeholder.classList.add('movie-poster');
        placeholder.textContent = "Постер недоступен"
        poster.replaceWith(placeholder);
    })

    let media;
    console.log(movie.Poster)
    if(movie.Poster !=='N/A') {
        poster.src = movie.Poster
        media = poster;
    } else {
        const placeholder = document.createElement('div');
        placeholder.classList.add('movie-poster');
        placeholder.textContent = "Постер недоступен"
        media = placeholder;
    }

    poster.alt = movie.Title;

    card.append(media,title,year);
    return card;
    }
    
    movies.forEach(movie => {
        moviesList.append(renderMovieCard(movie));
    })

    statusMessage.textContent = '';
}

catch(error) {
    console.error(error);
    statusMessage.textContent = "Не удалось загрузить фильмы";
}
})