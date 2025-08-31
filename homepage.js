let Cities = [];
const APIKEY = "a31bcb9c3125a10618fb7f2adf1f2e90";

const searchButton = document.querySelector("button");

searchButton.addEventListener('click', ()=>{
    const cityInput = document.querySelector("input").value.trim();
    if(!Cities.includes(cityInput)){
        Cities.push(cityInput);
        updateSearches(cityInput);
        findWeather(cityInput);
    }
})

function updateSearches(city){
    const container = document.querySelector(".previousSearches");
    const newDiv = document.createElement("div");
    newDiv.textContent = city;
    container.appendChild(newDiv);
}

async function findWeather(city) {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${APIKEY}&units=metric`;
    try {
        const response = await fetch(url);
        const data = await response.json();
        updateInfo(data)
        console.log(data);
    } catch (error) {
        console.error(error);
    }
}

function updateInfo(data){
    const infoContent = document.querySelector(".infoContent");
    infoContent.innerHTML = "";

    const cityName = document.createElement("div");
    cityName.textContent = `City: ${data.name}`;

    const temp = document.createElement("div");
    temp.textContent = `Temperature: ${data.main.temp}°C`;
    
    const humidity = document.createElement("div");
    humidity.textContent = `Humidity: ${data.main.humidity}%`;

    const conditionsDiv = document.createElement("div");
    conditionsDiv.textContent = `Conditions: ${data.weather[0].description}`;

    infoContent.append(cityName, temp, humidity, conditionsDiv);
}
