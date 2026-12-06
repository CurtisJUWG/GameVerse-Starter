
const API_URL = "https://www.freetogame.com/api/games?platform=all&sort-by=popularity";

const gameList = document.getElementById("game-list");
const statusMessage = document.getElementById("status-message");
const gameCount = document.getElementById("game-count");
const searchInput = document.getElementById("search-input");
const genreButtons = document.querySelectorAll(".genre-button");

let games = [];
let selectedGenre = "all";

// Get game information from the FreeToGame API.
async function loadGames(genre = "all") {
    statusMessage.textContent = "Loading games...";
    gameList.replaceChildren();
    gameCount.textContent = "";

    try {
        let url = API_URL;

        if (genre !== "all") {
            url = `https://www.freetogame.com/api/games?category=${encodeURIComponent(genre)}&sort-by=popularity`;
        }

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(`The API returned an error: ${response.status}`);
        }

        const data = await response.json();

        if (!Array.isArray(data)) {
            throw new Error("The API returned an unexpected response.");
        }

        games = data;
        displayGames();
    } catch (error) {
        console.error("Could not load games:", error);
        statusMessage.textContent =
            "Games could not be loaded. Please try again later.";
        gameCount.textContent = "";
    }
}

// Create and display game cards.
function displayGames() {
    const searchText = searchInput.value.trim().toLowerCase();

    const filteredGames = games.filter((game) => {
        return game.title.toLowerCase().includes(searchText);
    });

    gameList.replaceChildren();
    gameCount.textContent = `${filteredGames.length} games found`;

    if (filteredGames.length === 0) {
        statusMessage.textContent = "No games matched your search.";
        return;
    }

    statusMessage.textContent = "";

    const fragment = document.createDocumentFragment();

    filteredGames.forEach((game) => {
        const card = document.createElement("article");
        card.className = "game-card";

        const image = document.createElement("img");
        image.src = game.thumbnail;
        image.alt = `${game.title} game artwork`;
        image.loading = "lazy";

        const content = document.createElement("div");
        content.className = "game-card-content";

        const title = document.createElement("h3");
        title.textContent = game.title;

        const genre = document.createElement("p");
        genre.textContent = `Genre: ${game.genre || "Not listed"}`;

        const platform = document.createElement("p");
        platform.textContent = `Platform: ${game.platform || "Not listed"}`;

        const description = document.createElement("p");
        description.textContent =
            game.short_description || "No description available.";

        const gameLink = document.createElement("a");
        gameLink.href = game.game_url;
        gameLink.textContent = "View game";
        gameLink.target = "_blank";
        gameLink.rel = "noopener noreferrer";

        content.append(title, genre, platform, description, gameLink);
        card.append(image, content);
        fragment.appendChild(card);
    });

    gameList.appendChild(fragment);
}

// Search the games already loaded from the API.
searchInput.addEventListener("input", displayGames);

// Load a new group of games when a genre button is clicked.
genreButtons.forEach((button) => {
    button.addEventListener("click", () => {
        selectedGenre = button.dataset.genre;

        genreButtons.forEach((item) => {
            item.classList.remove("active");
        });

        button.classList.add("active");
        searchInput.value = "";
        loadGames(selectedGenre);
    });
});

// Check the contact form before showing a confirmation.
const contactForm = document.getElementById("contact-form");
const formMessage = document.getElementById("form-message");

contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!contactForm.checkValidity()) {
        contactForm.reportValidity();
        return;
    }

    formMessage.textContent =
        "Thanks for your message! This demo form does not send messages yet.";

    contactForm.reset();
});

// Start the website by loading games.
loadGames();
