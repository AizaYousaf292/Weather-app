
const country = "Pakistan";
let allCities = [];

// Load cities from CountriesNow API
async function loadCities() {
  const response = await fetch(
    "https://countriesnow.space/api/v0.1/countries/cities",
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ country: country })
    }
  );

  const data = await response.json();
  allCities = data.data;
}

loadCities();

// Show suggestions while typing
document.getElementById("city").addEventListener("input", function () {
  const value = this.value.toLowerCase();
  const suggestions = document.getElementById("suggestions");
  suggestions.innerHTML = "";

  if (value.length === 0) return;

  const filtered = allCities
    .filter(city => city.toLowerCase().startsWith(value))
    // .slice(0, 5); // limit to 5 suggestions

  filtered.forEach(city => {
    const li = document.createElement("li");
    li.textContent = city;

    // When clicked → fill input + get weather
    li.addEventListener("click", function () {
      document.getElementById("city").value = city;
      suggestions.innerHTML = "";
      getWeather(); //call your weather function
    });

    suggestions.appendChild(li);
  });
});

async function getWeather(){
    const city = document.getElementById('city').value;
    
// check input is empty
    if (!city) {
    alert("Please enter a city name.");
    return;
}
    const apiKey = 'beeea0cfe0b7adc1a504008ddaacab1d';
    const currentWeatherUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
    const forecastWeatherUrl = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`;


    try{
        const currentResponse = await fetch(currentWeatherUrl);
        const currentData = await currentResponse.json();

        document.getElementById('cityName').textContent = currentData.name;
        document.getElementById('temperature').textContent = `Temperature: ${currentData.main.temp}°C`;
        document.getElementById('description').textContent = currentData.weather[0].description;

        const currentIcon = currentData.weather[0].icon;
        document.querySelector('.current-weather .icon').innerHTML = `<img src="https://openweathermap.org/img/wn/${currentIcon}@2x.png" alt="weather icon">`;

        const forecastResponse = await fetch(forecastWeatherUrl);
        const forecastData = await forecastResponse.json();

        const forecastDays = document.querySelectorAll('.day');
        forecastDays.forEach((day, index) => {
            const forecast = forecastData.list[index * 8];
            const forecastIcon = forecast.weather[0].icon;

            const weekday = new Date(forecast.dt_txt).toLocaleDateString('en-US', {weekday: 'long'});
            day.querySelector('.weekday').textContent = weekday;
            day.querySelector('.icon').innerHTML =  `<img src="https://openweathermap.org/img/wn/${forecastIcon}@2x.png" alt="forecast icon">`;
            day.querySelector('.temp').textContent = `${Math.round(forecast.main.temp)}°C`;
        });

    } catch (error) {
        console.error('Error fetching weather data:', error);
    }
}











