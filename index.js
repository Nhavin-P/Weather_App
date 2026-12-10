//wather app

const weatherForm = document.querySelector('.weatherForm');
const cityInput = document.querySelector('.cityInput');
const card = document.querySelector('.card');

const apiKey = "5089b7e139937cbcc0d194fc5cc456ea";

weatherForm.addEventListener("submit", async event => {
    event.preventDefault();
    const city = cityInput.value;
    if(city){
        try {
           const weather = await getWeatherData(city)
           displayWeatherInfo(weather);
        } catch (error) {
            displayError("Error fetching weather data.");
        }
    }
    else{
        displayError("Please enter a city name.");
    }
});

async function getWeatherData(city){
    const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
    const response = await fetch(apiUrl);
    if(!response.ok){
        throw new Error("Error fetching weather data.");
    }
    return await response.json(); 
}
function displayWeatherInfo(data){
    const {name:city, main: {temp, humidity}, weather: [{description, id}]} = data;
    card.innerHTML = `
        <h2>${city}</h2>
        <p>Temperature: ${temp}°C</p>
        <p>Humidity: ${humidity}%</p>
        <p>Description: ${description}</p>
        <p>${getWeatherEmoji(id)}</p>
    `;
}
function getWeatherEmoji(weatherId) {
    // Implementation for weather emoji based on weather ID
    switch(true){
        case (weatherId >= 200 && weatherId < 300):
            return "⛈️";
        case (weatherId >= 300 && weatherId < 400):
            return "🌦️";
        case (weatherId >= 500 && weatherId < 600):
            return "🌧️";
        case (weatherId >= 600 && weatherId < 700):
            return "❄️";
        case (weatherId >= 700 && weatherId < 800):
            return "🌫️";
        case (weatherId === 800):
            return "☀️";
        default:
            return "❓";
    }
}
function displayError(message) {
    const errorDisplay = document.createElement("p");
errorDisplay.textContent = message;
errorDisplay.classList.add("errorDisplay");
card.textContent = "";
card.style.display = "flex";
card.appendChild(errorDisplay);
}