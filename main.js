const API_KEY = "c67e3943b1537eb384b2ac2193719538";
const API_URL = "https://api.openweathermap.org/data/2.5/weather";

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const weatherInfo = document.getElementById("weatherInfo");

async function fetchWeather(query) {
    const response = await fetch(
        `${API_URL}?q=${query}&units=metric&appid=${API_KEY}`
    );

    const data = await response.json();

    if (data.cod !== 200) {
        throw new Error("Not found");
    }

    return data;
}

async function submit() {
    const query = cityInput.value.trim();
    if (!query) return;

    weatherInfo.innerHTML = "Loading...";

    try {
        
        const data = await fetchWeather(query);
        render(data);
    } catch {
        try {
          
            const data = await fetchWeather(query + ",UZ");
            render(data);
        } catch {
            weatherInfo.innerHTML = "ГОРОД НЕ НАЙДЕН!";
        }
    }
}

function render(data) {
    weatherInfo.innerHTML = `
        <h2>${data.name}</h2>
        <div>${Math.round(data.main.temp)}°C</div>
        <div>${data.weather[0].description}</div>
        <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}.png">
    `;
}

searchBtn.addEventListener("click", submit);

cityInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") submit();
});
