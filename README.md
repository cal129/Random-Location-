# Random Location

Pick a random destination and see its live weather using the Open-Meteo API. Built as a lightweight static page.

## Features

-   Random destination picker with preloaded coordinates
-   Live weather fetch (temperature, wind) from Open-Meteo
-   Polished UI with gradients, card layout, and modern typography
-   Responsive design for mobile and desktop

## Quick Start

1. Open `index.html` in your browser; or
2. Serve locally (recommended for CORS-free fetch):

```bash
npx serve .
# or
python -m http.server 8000
```

Then visit http://localhost:3000 or http://localhost:8000 respectively.

## How It Works

-   Destinations are stored in `assets/js/script.js` as objects with `name`, `lat`, and `lon`.
-   `showDestination()` picks a random destination, then calls `getWeather(lat, lon)` to retrieve current weather.
-   Results render into the page: destination name plus temperature and windspeed.

## Project Structure

-   `index.html` – main page and layout
-   `assets/css/style.css` – styling (layout, gradients, buttons, card)
-   `assets/js/script.js` – destination data and weather logic

## Customization

-   Add or edit destinations in `assets/js/script.js`.
-   Adjust colors/typography via CSS variables at the top of `assets/css/style.css`.
-   Change the tagline or copy in `index.html`.

## Notes

-   Uses the free Open-Meteo API; no API key required.
    For best results, run with a local server so `fetch` requests work without CORS issues.

# Random-Location-
