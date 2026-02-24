const apiKey = "f8d537b4";


let movies = JSON.parse(localStorage.getItem("movies")) || [];

function saveToStorage() {
    localStorage.setItem("movies", JSON.stringify(movies));
}

function displayMovies() {
    const container = document.getElementById("movieContainer");
    container.innerHTML = "";

    // display newest movies at the top
    movies.slice().reverse().forEach(movie => {
        const movieCard = document.createElement("div");
        movieCard.classList.add("movie-card");

        movieCard.innerHTML = `
            <img src="${movie.poster}" alt="Poster">
            <div class="info">
                <h3>${movie.title}</h3>
                <p>Year: ${movie.year}</p>
                <p>IMDb Rating: ⭐ ${movie.rating}</p>
            </div>
            <button onclick="deleteMovie('${movie.id}')">✕</button>
        `;

        container.appendChild(movieCard);
    });
}

function addMovie() {
    const imdbID = document.getElementById("imdbInput").value.trim();

    fetch(`https://www.omdbapi.com/?i=${imdbID}&apikey=${apiKey}`)
        .then(response => response.json())
        .then(data => {
            if (data.Response === "True") {

                // Prevent duplicates
                if (movies.some(movie => movie.id === imdbID)) {
                    alert("Already added!");
                    document.getElementById('imdbInput').value = '';
                    return;
                }

                const newMovie = {
                    id: imdbID,
                    title: data.Title,
                    year: data.Year,
                    rating: data.imdbRating,
                    poster: data.Poster
                };

                movies.push(newMovie);
                saveToStorage();
                displayMovies();
                document.getElementById('imdbInput').value = '';
            } else {
                alert("Movie not found!");
               // document.getElementById('imdbInput').value = '';
            }
        });
}

function deleteMovie(id) {
    movies = movies.filter(movie => movie.id !== id);
    saveToStorage();
    displayMovies();
}

displayMovies();

// allow pressing Enter in the field to add
const imdbInput = document.getElementById('imdbInput');
if (imdbInput) {
    imdbInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            addMovie();
        }
    });
}