const destinations = [
    "Paris, France",
    "Tokyo, Japan",
    "New York City, USA",
    "Sydney, Australia",
    "Rome, Italy",
    "Cape Town, South Africa",
    "Rio de Janeiro, Brazil",
    "Barcelona, Spain",
    "Bangkok, Thailand",
    "Dubai, UAE",
    "Newquay, UK",
    "Nara, Japan",
    "Vancouver, Canada",
    "Marrakech, Morocco",
    "Lisbon, Portugal",
    "Amsterdam, Netherlands",
    "Cairo, Egypt",
    "Istanbul, Turkey",
    "Santorini, Greece",
    "Reykjavik, Iceland",
    "Siargao Island, Philippines",
    "Queenstown, New Zealand",
    "Prague, Czech Republic",
    "Budapest, Hungary",
    "Edinburgh, Scotland",
    "Hiroshima, Japan",
    "Zanzibar, Tanzania",
    "Krakow, Poland",
    "Seoul, South Korea",
    "Buenos Aires, Argentina",
    "Havana, Cuba",
    "Luton, UK",
    "Kyoto, Japan",
    "Auckland, New Zealand",
];

function getRandomDestination() {
    const randomIndex = Math.floor(Math.random() * destinations.length);
    return destinations[randomIndex];
}

function showDestination() {
    document.getElementById("result").innerText = getRandomDestination();
}
