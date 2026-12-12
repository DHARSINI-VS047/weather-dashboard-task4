
console.log("Weather Dashboard - Updated JavaScript Loaded");

const weatherForm = document.getElementById("weatherForm");
const cityInput = document.getElementById("cityInput");
const searchButton = document.getElementById("searchButton");
const message = document.getElementById("message");
const weatherCard = document.getElementById("weatherCard");

let searchNumber = 0;

// Handle search form
weatherForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const city = cityInput.value.trim();

    // Hide and clear old weather immediately
    weatherCard.hidden = true;
    weatherCard.style.display = "none";
    message.textContent = "";

    // Reject empty input
    if (city.length === 0) {
        message.textContent = "Please enter a city name.";
        return;
    }

    // Reject numbers-only or symbols-only input
    if (!/\p{L}/u.test(city)) {
        message.textContent =
            "Invalid city name. Please enter a valid city.";
        return;
    }

    await getWeather(city);
});

async function getWeather(city) {

    const currentSearch = ++searchNumber;

    searchButton.disabled = true;
    message.textContent = "Fetching weather data...";

    try {

        // STEP 1: Find the city
        const geoUrl =
            `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=10&language=en&format=json`;

        const geoResponse = await fetch(geoUrl);

        if (!geoResponse.ok) {
            throw new Error("Unable to connect to location service.");
        }

        const geoData = await geoResponse.json();

        // STEP 2: Check whether city exists
        if (!geoData.results || geoData.results.length === 0) {
            throw new Error("City not found. Please try another city.");
        }

        // Ignore an older search if a newer one was submitted
        if (currentSearch !== searchNumber) return;

        // Prefer an exact city-name match; otherwise use the best API result
        const location = geoData.results.find(
            item => item.name.toLowerCase() === city.toLowerCase()
        ) || geoData.results[0];

        // STEP 3: Fetch weather data
        const weatherUrl =
            `https://api.open-meteo.com/v1/forecast?latitude=${location.latitude}&longitude=${location.longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&timezone=auto`;

        const weatherResponse = await fetch(weatherUrl);

        if (!weatherResponse.ok) {
            throw new Error("Unable to fetch weather information.");
        }

        const weatherData = await weatherResponse.json();

        if (!weatherData.current) {
            throw new Error("Weather information is unavailable.");
        }

        if (currentSearch !== searchNumber) return;

        const current = weatherData.current;

        // STEP 4: Display new weather information
        document.getElementById("cityName").textContent =
            `${location.name}, ${location.country}`;

        document.getElementById("temperature").textContent =
            current.temperature_2m;

        document.getElementById("humidity").textContent =
            `${current.relative_humidity_2m}%`;

        document.getElementById("windSpeed").textContent =
            `${current.wind_speed_10m} km/h`;

        document.getElementById("feelsLike").textContent =
            `${current.apparent_temperature}°C`;

        document.getElementById("weatherDescription").textContent =
            getWeatherDescription(current.weather_code);

        weatherCard.hidden = false;
        weatherCard.style.display = "block";

        message.textContent = "";

    } catch (error) {

        if (currentSearch !== searchNumber) return;

        weatherCard.hidden = true;
        weatherCard.style.display = "none";

        message.textContent = error.message;

    } finally {

        if (currentSearch === searchNumber) {
            searchButton.disabled = false;
        }
    }
}

// Convert weather codes into descriptions
function getWeatherDescription(code) {

    if (code === 0) return "Clear Sky";
    if ([1, 2, 3].includes(code)) return "Partly Cloudy";
    if ([45, 48].includes(code)) return "Foggy";
    if ([51, 53, 55].includes(code)) return "Drizzle";
    if ([61, 63, 65].includes(code)) return "Rain";
    if ([71, 73, 75].includes(code)) return "Snow";
    if ([80, 81, 82].includes(code)) return "Rain Showers";
    if ([95, 96, 99].includes(code)) return "Thunderstorm";

    return "Weather information available";
}
