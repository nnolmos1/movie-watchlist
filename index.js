const searchBtn = document.getElementById("search-btn")
const searchInput = document.getElementById("search-input")
const movieResults = document.getElementById("movie-results")

searchBtn.addEventListener("click", searchMovies)

function searchMovies() {
    const title = searchInput.value;
    fetch(`https://www.omdbapi.com/?apikey=4b746870&s=${title}`) //first fetch to get the list of movies based on the search title
        .then(response => response.json())
        .then(data => {
            movieResults.innerHTML = ""

            if (data.Response === "False") {
                movieResults.innerHTML = ` <p id="no-movies">No movies found for that search.</p>`
                return
            }

            document.getElementById("no-data").classList.add("hidden")
            
            data.Search.forEach((movie, index) => {

            //second fetch to get more details about the movie using its imdbID
            fetch(`https://www.omdbapi.com/?apikey=4b746870&i=${movie.imdbID}`)
                .then(response => response.json())
                .then(movieDetails => {

                    movieResults.innerHTML += `
                        <div class="movie-card">
                          style="animation-delay: ${index * 0.1}s">
                            <img class="movie-poster"
                                src="${movieDetails.Poster === 'N/A'
                                        ? './images/noposter.png'
                                        : movieDetails.Poster}"
                                alt="${movieDetails.Title} poster"
                                onerror="this.src='./images/noposter.png'">

                            <div class="movie-info">

                                <div class="movie-header">
                                    <h2 id="movie-title">
                                        ${movieDetails.Title}
                                    </h2>

                                    <p id="movie-rating">
                                        ⭐ ${movieDetails.imdbRating}
                                    </p>
                                </div>

                                <div class="movie-subheader">
                                    <p id="movie-runtime">
                                        ${movieDetails.Runtime}
                                    </p>

                                    <p id="movie-genre">
                                        ${movieDetails.Genre}
                                    </p>

                                    <div id="watchlist-container">
                                        <img id="watchlist-btn"
                                                src="./images/plus.svg"
                                                alt="Add to watchlist button">

                                        <p>Watchlist</p>
                                    </div>   
                                </div>

                                <p id="movie-plot">
                                    ${movieDetails.Plot}
                                </p>

                            </div>
                        </div>
                    `
                })
            })
        })
}