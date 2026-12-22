const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");

async function checkWeather(city) {
    try {
        // 1. Get Latitude and Longitude for the entered city
        const geoUrl = `https://open-meteo.com{city}&count=1&language=en&format=json`;
        const geoResponse = await fetch(geoUrl);
        const geoData = await geoResponse.json();

        if (!geoData.results || geoData.results.length === 0) {
            document.getElementById("errorMsg").style.display = "block";
            document.getElementById("weatherBox").style.display = "none";
            return;
        }

        const { latitude, longitude, name, country } = geoData.results[0];

        // 2. Get Weather data using the coordinates
        const weatherUrl = `https://open-meteo.com{latitude}&longitude=${longitude}&current_weather=true`;
        const weatherResponse = await fetch(weatherUrl);
        const weatherData = await weatherResponse.json();

        // 3. Update the HTML with the fetched data
        document.getElementById("cityName").innerHTML = `${name}, ${country}`;
        document.getElementById("temp").innerHTML = Math.round(weatherData.current_weather.temperature) + "°C";
        document.getElementById("wind").innerHTML = weatherData.current_weather.windspeed + " km/h";
        document.getElementById("condition").innerHTML = getWeatherDescription(weatherData.current_weather.weathercode);

        document.getElementById("weatherBox").style.display = "block";
        document.getElementById("errorMsg").style.display = "none";

    } catch (error) {
        console.error("Error fetching weather:", error);
    }
}

// Helper function to convert weather codes into text
function getWeatherDescription(code) {
    if (code === 0) return "Clear Sky ☀️";
    if (code >= 1 && code <= 3) return "Partly Cloudy ⛅";
    if (code >= 45 && code <= 48) return "Foggy 🌫️";
    if (code >= 51 && code <= 67) return "Rainy 🌧️";
    if (code >= 71 && code <= 77) return "Snowy ❄️";
    if (code >= 80 && code <= 99) return "Thunderstorm ⛈️";
    return "Moderate Weather";
}

// Search on button click
searchBtn.addEventListener("click", () => {
    if (cityInput.value.trim() !== "") {
        checkWeather(cityInput.value.trim());
    }
});

// Search on pressing 'Enter' key
cityInput.addEventListener("keypress", (event) => {
    if (event.key === "Enter" && cityInput.value.trim() !== "") {
        checkWeather(cityInput.value.trim());
    }
});
