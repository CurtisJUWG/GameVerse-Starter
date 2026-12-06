console.log("GameVerse JavaScript is working!");
const API_BASE = "https://www.freetogame.com/api/games";

const gameList = document.getElementById("game-list");
const gameCount = document.getElementById("game-count");
const statusMessage = document.getElementById("status-message");
const searchInput = document.getElementById("search-input");
const genreButtons = document.querySelectorAll(".genre-button");
const retryButton = document.getElementById("retry-button");

let games = [];
let selectedGenre = "all";
let requestNumber = 0;

// Get games from the FreeToGame API.
async function loadGames(genre = "all") {
    const currentRequest = ++requestNumber;

    statusMessage.textContent = "Loading games...";
    gameCount.textContent = "";
    retryButton.hidden = true;
    gameList.replaceChildren();

    const url = genre === "all"
        ? `${API_BASE}?platform=all&sort-by=popularity`
        : `${API_BASE}?category=${encodeURIComponent(genre)}&sort-by=popularity`;

    try {
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(`Server response: ${response.status}`);
        }

        const data = await response.json();

        if (!Array.isArray(data)) {
            throw new Error("The game information was not in the expected format.");
        }

        // Ignore an older request if the visitor has selected another genre.
        if (currentRequest !== requestNumber) {
            return;
        }

        games = data;
        displayGames();

    } catch (error) {
        if (currentRequest !== requestNumber) {
            return;
        }

        console.error("GameVerse API error:", error);

        games = [];
        gameList.replaceChildren();
        gameCount.textContent = "";
        statusMessage.textContent =
            "We couldn't load the games. Check your internet connection or try again.";
        retryButton.hidden = false;
    }
}

// Display games and apply the search.
function displayGames() {
    const searchText = searchInput.value.trim().toLowerCase();

    const filteredGames = games.filter((game) => {
        const title = (game.title || "").toLowerCase();
        return title.includes(searchText);
    });

    gameList.replaceChildren();

    gameCount.textContent =
        `${filteredGames.length} game${filteredGames.length === 1 ? "" : "s"} found`;

    if (filteredGames.length === 0) {
        statusMessage.textContent = "No games found. Try another search.";
        return;
    }

    statusMessage.textContent = "";

    const fragment = document.createDocumentFragment();

    filteredGames.forEach((game) => {
        const card = document.createElement("article");
        card.className = "game-card";

        const image = document.createElement("img");
        image.src = game.thumbnail || "";
        image.alt = game.title
            ? `${game.title} game artwork`
            : "Game artwork";
        image.loading = "lazy";

        image.addEventListener("error", () => {
            image.hidden = true;
        });

        const content = document.createElement("div");
        content.className = "game-card-content";

        const title = document.createElement("h3");
        title.textContent = game.title || "Untitled game";

        const genre = document.createElement("p");
        genre.textContent = `Genre: ${game.genre || "Not listed"}`;

        const platform = document.createElement("p");
        platform.textContent = `Platform: ${game.platform || "Not listed"}`;

        const description = document.createElement("p");
        description.textContent =
            game.short_description || "No description available.";

        const gameLink = document.createElement("a");
        gameLink.href = game.game_url || "https://www.freetogame.com/";
        gameLink.textContent = "View Game";
        gameLink.target = "_blank";
        gameLink.rel = "noopener noreferrer";

        content.append(title, genre, platform, description, gameLink);
        card.append(image, content);
        fragment.appendChild(card);
    });

    gameList.appendChild(fragment);
}

// Search while the visitor types.
searchInput.addEventListener("input", () => {
    displayGames();
});

// Change the genre when a button is clicked.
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

// Try loading the games again if the API request fails.
retryButton.addEventListener("click", () => {
    loadGames(selectedGenre);
});

// Validate the contact form.
const contactForm = document.getElementById("contact-form");
const formMessage = document.getElementById("form-message");

contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!contactForm.checkValidity()) {
        contactForm.reportValidity();
        return;
    }

    formMessage.textContent =
        "Thank you! Your form passed validation. Messages are not sent or stored by this demo.";

    contactForm.reset();
});

// Load the games when the website opens.
loadGames();
