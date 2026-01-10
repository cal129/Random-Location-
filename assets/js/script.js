const destinations = [
    { name: "Paris, France", lat: 48.8566, lon: 2.3522 },
    { name: "Tokyo, Japan", lat: 35.6895, lon: 139.6917 },
    { name: "New York City, USA", lat: 40.7128, lon: -74.006 },
    { name: "Sydney, Australia", lat: -33.8688, lon: 151.2093 },
    { name: "Rome, Italy", lat: 41.9028, lon: 12.4964 },
    { name: "Cape Town, South Africa", lat: -33.9249, lon: 18.4241 },
    { name: "Rio de Janeiro, Brazil", lat: -22.9068, lon: -43.1729 },
    { name: "Barcelona, Spain", lat: 41.3851, lon: 2.1734 },
    { name: "Bangkok, Thailand", lat: 13.7563, lon: 100.5018 },
    { name: "Dubai, UAE", lat: 25.2048, lon: 55.2708 },
    { name: "Newquay, UK", lat: 50.4155, lon: -5.0737 },
    { name: "Nara, Japan", lat: 34.6851, lon: 135.8048 },
    { name: "Vancouver, Canada", lat: 49.2827, lon: -123.1207 },
    { name: "Marrakech, Morocco", lat: 31.6295, lon: -7.9811 },
    { name: "Lisbon, Portugal", lat: 38.7223, lon: -9.1393 },
    { name: "Amsterdam, Netherlands", lat: 52.3676, lon: 4.9041 },
    { name: "Cairo, Egypt", lat: 30.0444, lon: 31.2357 },
    { name: "Istanbul, Turkey", lat: 41.0082, lon: 28.9784 },
    { name: "Santorini, Greece", lat: 36.3932, lon: 25.4615 },
    { name: "Reykjavik, Iceland", lat: 64.1466, lon: -21.9426 },
    { name: "Siargao Island, Philippines", lat: 9.8489, lon: 126.0425 },
    { name: "Queenstown, New Zealand", lat: -45.0312, lon: 168.6626 },
    { name: "Prague, Czech Republic", lat: 50.0755, lon: 14.4378 },
    { name: "Budapest, Hungary", lat: 47.4979, lon: 19.0402 },
    { name: "Edinburgh, Scotland", lat: 55.9533, lon: -3.1883 },
    { name: "Hiroshima, Japan", lat: 34.3853, lon: 132.4553 },
    { name: "Zanzibar, Tanzania", lat: -6.1659, lon: 39.2026 },
    { name: "Krakow, Poland", lat: 50.0647, lon: 19.945 },
    { name: "Seoul, South Korea", lat: 37.5665, lon: 126.978 },
    { name: "Buenos Aires, Argentina", lat: -34.6037, lon: -58.3816 },
    { name: "Havana, Cuba", lat: 23.1136, lon: -82.3666 },
    { name: "Luton, UK", lat: 51.8787, lon: -0.42 },
    { name: "Kyoto, Japan", lat: 35.0116, lon: 135.7681 },
    { name: "Auckland, New Zealand", lat: -36.8485, lon: 174.7633 },
    { name: "Bali, Indonesia", lat: -8.3405, lon: 115.092 },
    { name: "Phuket, Thailand", lat: 7.8804, lon: 98.3923 },
    { name: "Hanoi, Vietnam", lat: 21.0278, lon: 105.8342 },
    { name: "Ho Chi Minh City, Vietnam", lat: 10.8231, lon: 106.6297 },
    { name: "Siem Reap, Cambodia", lat: 13.3671, lon: 103.8443 },
    { name: "Angkor Wat, Cambodia", lat: 13.4125, lon: 103.867 },
    { name: "Manila, Philippines", lat: 14.5995, lon: 120.9842 },
    { name: "Boracay, Philippines", lat: 11.9674, lon: 121.9248 },
    { name: "Melbourne, Australia", lat: -37.8136, lon: 144.9631 },
    { name: "Brisbane, Australia", lat: -27.4698, lon: 153.0251 },
    { name: "Cairns, Australia", lat: -16.9186, lon: 145.7781 },
    { name: "Great Barrier Reef, Australia", lat: -18.2871, lon: 147.6992 },
    { name: "Christchurch, New Zealand", lat: -43.5321, lon: 172.6362 },
    { name: "Wellington, New Zealand", lat: -41.2865, lon: 174.7762 },
    { name: "Rotorua, New Zealand", lat: -38.1368, lon: 176.2497 },
    { name: "Goa, India", lat: 15.2993, lon: 74.124 },
    { name: "Mumbai, India", lat: 19.076, lon: 72.8777 },
    { name: "Jaipur, India", lat: 26.9124, lon: 75.7873 },
    { name: "Chiang Mai, Thailand", lat: 18.7061, lon: 98.9817 },
    { name: "Okinawa, Japan", lat: 26.2124, lon: 127.6809 },
    { name: "Osaka, Japan", lat: 34.6937, lon: 135.5023 },
    { name: "Nagasaki, Japan", lat: 32.7503, lon: 129.8777 },
    { name: "Milan, Italy", lat: 45.4642, lon: 9.19 },
    { name: "Venice, Italy", lat: 45.4408, lon: 12.3155 },
    { name: "Florence, Italy", lat: 43.7696, lon: 11.2558 },
    { name: "Colombo, Sri Lanka", lat: 6.9271, lon: 79.8612 },
    { name: "Kandy, Sri Lanka", lat: 7.2906, lon: 80.6337 },
    { name: "Galle Fort, Sri Lanka", lat: 6.026, lon: 80.217 },
];

async function getWeather(lat, lon) {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&timezone=auto`;

    const response = await fetch(url);
    const data = await response.json();

    console.log("Weather API response:", data);

    return data.current_weather;
}

async function showDestination() {
    const locationElement = document.getElementById("location");
    const weatherElement = document.getElementById("weather");

    locationElement.innerText = "";
    weatherElement.innerText = "Fetching weather...";

    const randomIndex = Math.floor(Math.random() * destinations.length);
    const destination = destinations[randomIndex];

    console.log("Chosen destination:", destination);

    locationElement.innerText = "Woohoo, we are going to " + destination.name;

    try {
        const weather = await getWeather(destination.lat, destination.lon);

        if (!weather) {
            weatherElement.innerText = "Weather unavailable.";
            return;
        }

        const comment = getTemperatureComment(weather.temperature);

        weatherElement.innerText =
            `Temperature: ${weather.temperature}°C\n` +
            `Wind: ${weather.windspeed} km/h\n\n` +
            comment;
    } catch (error) {
        console.error("Weather fetch error:", error);
        weatherElement.innerText = "Could not load weather data.";
    }
}

function getTemperatureComment(temp) {
    if (temp >= 30) {
        return "🔥 It's seriously hot — pack sunscreen!";
    }
    if (temp >= 25) {
        return "🔥 Rather hot — Don't melt!";
    }
    if (temp >= 20) {
        return "😎 Warm and lovely — perfect exploring weather.";
    }
    if (temp >= 10) {
        return "🌤️ Mild and comfortable — bring a light jacket.";
    }
    if (temp >= 0) {
        return "🧥 A bit chilly — wrap up warm.";
    }
    return "❄️ Freezing! Pack layers and maybe a hot chocolate.";
}

document
    .getElementById("generateBtn")
    .addEventListener("click", showDestination);
