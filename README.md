
# GameVerse

GameVerse is a small video game discovery website. It lets visitors browse free-to-play games, filter by genre, and search for titles.

## Features

- Loads game information from the FreeToGame API.
- Browse games by genre.
- Search for games by title.
- Responsive layout for desktop and mobile.
- Contact form with basic browser validation.

## Built With

- HTML
- CSS
- JavaScript
- FreeToGame REST API

## API

Game information comes from the FreeToGame API:

https://www.freetogame.com/api-doc

The API does not require an API key. FreeToGame is credited in the website footer.

## Run Locally

1. Download or clone this repository.
2. Open the project folder in Visual Studio Code.
3. Open `index.html` using Live Server.
4. Make sure you have an internet connection so the API can load game information.

## Project Files

- `index.html` - Website structure.
- `styles.css` - Website appearance and responsive layout.
- `app.js` - API requests, game display, search, and form validation.

## Limitations

The website uses a public API that focuses on free-to-play games. The contact form currently validates input and displays a confirmation but does not send messages to a server.
