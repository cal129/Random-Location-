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
    "Bali, Indonesia",
    "Phuket, Thailand",
    "Hanoi, Vietnam",
    "Ho Chi Minh City, Vietnam",
    "Siem Reap, Cambodia",
    "Angkor Wat, Cambodia",
    "Manila, Philippines",
    "Boracay, Philippines",
    "Melbourne, Australia",
    "Brisbane, Australia",
    "Cairns, Australia",
    "Great Barrier Reef, Australia",
    "Christchurch, New Zealand",
    "Wellington, New Zealand",
    "Rotorua, New Zealand",
    "Goa, India",
    "Mumbai, India",
    "Jaipur, India",
    "Chiang Mai, Thailand",
    "Okinawa, Japan",
    "Osaka, Japan",
    "Nagasaki, Japan",
    "Milan, Italy",
    "Venice, Italy",
    "Florence, Italy",
    "Colombo, Sri Lanka",
    "Kandy, Sri Lanka",
    "Galle, Sri Lanka",
];

function getRandomDestination() {
    const randomIndex = Math.floor(Math.random() * destinations.length);
    return destinations[randomIndex];
}

function showDestination() {
    document.getElementById("result").innerText = getRandomDestination();
}

document
    .getElementById("random-btn")
    .addEventListener("click", showDestination);
