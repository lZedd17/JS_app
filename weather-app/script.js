const weatherForm = document.querySelector('#weatherForm');
const cityInput = document.querySelector('#cityInput');

const weatherCodes = {
    0: { text: "Ясно", icon: "01d" },
    1: { text: "Преимущественно ясно", icon: "02d" },
    2: { text: "Переменная облачность", icon: "03d" },
    3: { text: "Пасмурно", icon: "04d" },
    45: { text: "Туман", icon: "50d" },
    48: { text: "Туман с изморозью", icon: "50d" },
    51: { text: "Слабая морось", icon: "09d" },
    53: { text: "Морось", icon: "09d" },
    55: { text: "Сильная морось", icon: "09d" },
    56: { text: "Ледяная морось", icon: "09d" },
    57: { text: "Сильная ледяная морось", icon: "09d" },
    61: { text: "Слабый дождь", icon: "10d" },
    63: { text: "Дождь", icon: "10d" },
    65: { text: "Сильный дождь", icon: "10d" },
    66: { text: "Ледяной дождь", icon: "13d" },
    67: { text: "Сильный ледяной дождь", icon: "13d" },
    71: { text: "Слабый снег", icon: "13d" },
    73: { text: "Снег", icon: "13d" },
    75: { text: "Сильный снег", icon: "13d" },
    77: { text: "Снежные зёрна", icon: "13d" },
    80: { text: "Слабый ливень", icon: "09d" },
    81: { text: "Ливень", icon: "09d" },
    82: { text: "Сильный ливень", icon: "09d" },
    85: { text: "Снежный заряд", icon: "13d" },
    86: { text: "Сильный снежный заряд", icon: "13d" },
    95: { text: "Гроза", icon: "11d" },
    96: { text: "Гроза с градом", icon: "11d" },
    99: { text: "Гроза с сильным градом", icon: "11d" }
};




weatherForm.addEventListener('submit',async (e) => {
    e.preventDefault();
    try{
     const city = cityInput.value.trim();
     if(city === "") return;
    
     const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=10&language=en&format=json`;

     const geoResponse = await fetch(geoUrl);
     if(!geoResponse.ok){
            throw new Error("Ошибка кода города")
        }
     const geoData = await geoResponse.json();

     

     if(!geoData.results || geoData.results.length === 0) {
        throw new Error('Город не найден')
     };

     
    const place = geoData.results[0]

    // const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${place.latitude}&longitude=${place.longitude}&hourly=temperature_2m&current=temperature_2m`
    const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${place.latitude}&longitude=${place.longitude}&hourly=temperature_2m&current=temperature_2m,relative_humidity_2m,apparent_temperature,wind_speed_10m,weather_code`;
    const weatherResponse = await fetch(weatherUrl);
if(!weatherResponse.ok) {
    throw new Error('Ошибка загрузки погоды')
}

    const weatherData = await weatherResponse.json();

    const times = weatherData.hourly.time;
    const hourlyForecast = document.querySelector('#hourlyForecast')
    hourlyForecast.innerHTML = '';
    

    const temperature = weatherData.hourly.temperature_2m;

    const temperatureElement = document.querySelector('#temperature');
    temperatureElement.textContent = weatherData.current.temperature_2m;

    const weatherCard = document.querySelector('#weatherCard');
    weatherCard.hidden = false;

    const humidity = document.querySelector('#humidity')
    humidity.textContent = weatherData.current.relative_humidity_2m + " %"

    const windSpeed = document.querySelector('#windSpeed');
    windSpeed.textContent = weatherData.current.wind_speed_10m + " км/ч";

    const feelsLike = document.querySelector('#feelsLike')
    feelsLike.textContent = weatherData.current.apparent_temperature + " °C";

    const cityName = document.querySelector('#cityName');
    cityName.textContent = place.name;

    const description = document.querySelector('#description');
const weatherIcon = document.querySelector('#weatherIcon');

const weatherCode = weatherData.current.weather_code;
const weather = weatherCodes[weatherCode];

if (weather) {
    description.textContent = weather.text;
    weatherIcon.src = `https://openweathermap.org/img/wn/${weather.icon}@2x.png`;
    weatherIcon.hidden = false;
} else {
    description.textContent = "Неизвестная погода";
    weatherIcon.hidden = true;
}

    for(let i = 0; i < 24; i++){
       const card = document.createElement('div');
       card.classList.add('hourly-card');
       card.innerHTML = `
        <span>${times[i].slice(11, 16)}</span>
        <strong>${temperature[i]} °C</strong>
    `;

    hourlyForecast.append(card);

    }

    console.log(weatherData.current)
}
catch(error){
    alert(error.message)
};
})