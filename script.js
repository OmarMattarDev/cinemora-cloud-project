
// =========================
// MOVIES DATA
// =========================

const movies = [

    {
        id: 1,
        title: "Interstellar",
        year: 2014,
        genre: "Sci-Fi",
        rating: 8.7,
        duration: "2h 49m",
        image: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
        description: "A team of explorers travels beyond this galaxy to discover whether mankind has a future among the stars."
    },

    {
        id: 2,
        title: "Inception",
        year: 2010,
        genre: "Sci-Fi",
        rating: 8.8,
        duration: "2h 28m",
        image: "https://image.tmdb.org/t/p/w500/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg",
        description: "A skilled thief enters people's dreams to steal secrets and faces his most challenging mission."
    },

    {
        id: 3,
        title: "The Dark Knight",
        year: 2008,
        genre: "Action",
        rating: 9.0,
        duration: "2h 32m",
        image: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
        description: "Batman faces his greatest challenge when a dangerous criminal creates chaos in Gotham City."
    },

    {
        id: 4,
        title: "The Martian",
        year: 2015,
        genre: "Sci-Fi",
        rating: 8.0,
        duration: "2h 24m",
        image: "https://image.tmdb.org/t/p/w500/5aGhaIH3ro1TxeD9me8oz6x5T5V.jpg",
        description: "An astronaut becomes stranded on Mars and must find a way to survive until help arrives."
    },

    {
        id: 5,
        title: "Avengers: Endgame",
        year: 2019,
        genre: "Action",
        rating: 8.4,
        duration: "3h 1m",
        image: "https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg",
        description: "The Avengers reunite for one final mission to restore balance to the universe."
    },

    {
        id: 6,
        title: "The Shawshank Redemption",
        year: 1994,
        genre: "Drama",
        rating: 9.3,
        duration: "2h 22m",
        image: "https://image.tmdb.org/t/p/w500/9cqNxx0GxF0bflZmeSMuL5tnGzr.jpg",
        description: "Two prisoners develop a powerful friendship while holding on to hope inside Shawshank prison."
    }

];


// =========================
// HTML ELEMENTS
// =========================

const moviesGrid = document.getElementById("moviesGrid");

const searchInput = document.getElementById("searchInput");

const filterButtons = document.querySelectorAll(".filter-btn");

const movieCount = document.getElementById("movieCount");

const emptyMessage = document.getElementById("emptyMessage");

const movieModal = document.getElementById("movieModal");

const modalImage = document.getElementById("modalImage");

const modalTitle = document.getElementById("modalTitle");

const modalMeta = document.getElementById("modalMeta");

const modalDescription = document.getElementById("modalDescription");

const closeModal = document.getElementById("closeModal");

const featuredButton = document.getElementById("featuredButton");


// =========================
// APPLICATION STATE
// =========================

let selectedGenre = "All";


// =========================
// DISPLAY MOVIES
// =========================

function displayMovies() {

    const searchText = searchInput.value.toLowerCase().trim();

    const filteredMovies = movies.filter(movie => {

        const matchesSearch = movie.title
            .toLowerCase()
            .includes(searchText);

        const matchesGenre =
            selectedGenre === "All" ||
            movie.genre === selectedGenre;

        return matchesSearch && matchesGenre;

    });


    moviesGrid.innerHTML = "";

    movieCount.textContent =
        `${filteredMovies.length} Movies`;

    emptyMessage.style.display =
        filteredMovies.length === 0 ? "block" : "none";


    filteredMovies.forEach(movie => {

        const card = document.createElement("div");

        card.className = "movie-card";

        card.innerHTML = `

            <img src="${movie.image}" alt="${movie.title}">

            <div class="card-info">

                <h3>${movie.title}</h3>

                <div class="card-meta">

                    <span>${movie.year} · ${movie.genre}</span>

                    <span class="rating">
                        ★ ${movie.rating}
                    </span>

                </div>

                <button data-movie-id="${movie.id}">
                    View Details
                </button>

            </div>

        `;

        moviesGrid.appendChild(card);

    });

}


// =========================
// SEARCH MOVIES
// =========================

searchInput.addEventListener("input", function() {

    displayMovies();

});


// =========================
// FILTER MOVIES BY GENRE
// =========================

filterButtons.forEach(button => {

    button.addEventListener("click", function() {

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        this.classList.add("active");

        selectedGenre = this.dataset.genre;

        displayMovies();

    });

});


// =========================
// SHOW MOVIE DETAILS
// =========================

function showMovieDetails(id) {

    const movie = movies.find(movie => movie.id === id);

    if (!movie) {
        return;
    }

    modalImage.src = movie.image;

    modalImage.alt = movie.title;

    modalTitle.textContent = movie.title;

    modalMeta.textContent =
        `${movie.year} | ${movie.genre} | ★ ${movie.rating} | ${movie.duration}`;

    modalDescription.textContent = movie.description;

    movieModal.classList.add("show");

}


// =========================
// MOVIE CARD BUTTONS
// =========================

moviesGrid.addEventListener("click", function(event) {

    const button = event.target.closest("button");

    if (!button) {
        return;
    }

    const movieId = Number(button.dataset.movieId);

    showMovieDetails(movieId);

});


// =========================
// FEATURED MOVIE BUTTON
// =========================

featuredButton.addEventListener("click", function() {

    showMovieDetails(1);

});


// =========================
// CLOSE MODAL
// =========================

closeModal.addEventListener("click", function() {

    movieModal.classList.remove("show");

});

movieModal.addEventListener("click", function(event) {

    if (event.target === movieModal) {

        movieModal.classList.remove("show");

    }

});


// Close modal using Escape key
document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {

        movieModal.classList.remove("show");

    }

});


// =========================
// START APPLICATION
// =========================

displayMovies();
