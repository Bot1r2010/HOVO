const API_KEY = "c67e3943b1537eb384b2ac2193719538";
const API = "https://api.openweathermap.org/data/2.5/weather";

const cityInput = document.getElementById("cityInput");
const weatherInfo = document.getElementById("weatherInfo");
const searchBtn = document.getElementById("searchBtn");
const bg = document.getElementById("bg");

const images = {
    Clear: [
        "https://images.unsplash.com/1501973801540-537f08ccae7b",
        "https://images.unsplash.com/1501785888041-af3ef285b470"
    ],
    Clouds: [
        "https://images.unsplash.com/1501630834273-4b5604d2ee31",
        "https://images.unsplash.com/1527482797697-8795b05a13fe"
    ],
    Rain: [
        "https://images.unsplash.com/1504384308090-c894fdcc538d",
        "https://images.unsplash.com/1519692933481-e162a57d6721"
    ],
    Snow: [
        "https://images.unsplash.com/1483728642387-6c3bdd6c93e5"
    ],
    Thunderstorm: [
        "https://images.unsplash.com/1500673922987-e212871fec22"
    ],
    Mist: [
        "https://images.unsplash.com/1500530855697-b586d89ba3ee"
    ]
};

const setBackground = weather => {
    const list = images[weather] || images.Clear;
    const img = list[Math.floor(Math.random() * list.length)];

    bg.style.opacity = 0;
    setTimeout(() => {
        bg.style.backgroundImage = `url("${img}")`;
        bg.style.opacity = 1;
    }, 300);
};

const getWeather = async city => {
    const res = await fetch(`${API}?q=${city}&units=metric&appid=${API_KEY}`);
    if (!res.ok) throw 0;
    return res.json();
};

const render = data => {
    setBackground(data.weather[0].main);

    weatherInfo.innerHTML = `
        <div class="city">${data.name}, ${data.sys.country}</div>
        <img class="weather-icon"
             src="https://openweathermap.org/img/wn/${data.weather[0].icon}@4x.png">
        <div class="temp">${Math.round(data.main.temp)}°</div>
        <div class="desc">${data.weather[0].description}</div>
    `;
};

searchBtn.onclick = async () => {
    const city = cityInput.value.trim();
    if (!city) return;

    weatherInfo.innerHTML = "Loading...";

    try {
        render(await getWeather(city));
    } catch {
        weatherInfo.innerHTML = "❌ City not found";
    }
};
