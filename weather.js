const apiKey = "YOUR_API_KEY"; // Get an API key from OpenWeather
const weatherInfo = document.getElementById("weather-info");
const locationInput = document.getElementById("location");

async function getWeather() {
    const location = locationInput.value.trim();
    if (!location) {
        weatherInfo.innerHTML = `<p style="color: red;">❌ Please enter a valid location!</p>`;
        return;
    }

    weatherInfo.innerHTML = `<p>🌍 Fetching weather for <strong>${location}</strong>... Please wait.</p>`;

    try {
        const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${location}&appid=${apiKey}&units=metric`);
        const data = await response.json();

        if (data.cod === "404") {
            weatherInfo.innerHTML = `<p style="color: red;">⚠️ Location not found. Try another!</p>`;
            return;
        }

        // Extract weather details
        const temp = data.main.temp;
        const weatherCondition = data.weather[0].main;
        const icon = data.weather[0].icon;

        // Update the weather info display
        weatherInfo.innerHTML = `
            <div style="padding: 20px; background: rgba(0, 0, 0, 0.3); border-radius: 10px;">
                <h2>📍 ${data.name}, ${data.sys.country}</h2>
                <p><img src="https://openweathermap.org/img/wn/${icon}@2x.png" alt="${weatherCondition}"></p>
                <h3>${temp}°C - ${weatherCondition}</h3>
            </div>
        `;

        // Change background based on weather
        updateBackground(weatherCondition);
    } catch (error) {
        weatherInfo.innerHTML = `<p style="color: red;">🚨 Error fetching weather data. Try again!</p>`;
    }
}

function updateBackground(condition) {
    let bgUrl;

    if (condition.includes("Clear")) {
        bgUrl = "https://source.unsplash.com/1600x900/?sunny";
    } else if (condition.includes("Cloud")) {
        bgUrl = "https://source.unsplash.com/1600x900/?cloudy";
    } else if (condition.includes("Rain")) {
        bgUrl = "https://source.unsplash.com/1600x900/?rain";
    } else if (condition.includes("Snow")) {
        bgUrl = "https://source.unsplash.com/1600x900/?snow";
    } else {
        bgUrl = "https://source.unsplash.com/1600x900/?weather";
    }

    document.body.style.background = `url(${bgUrl}) no-repeat center center/cover`;
}