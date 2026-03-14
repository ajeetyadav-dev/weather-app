const apiKey = "4ef62068cfeebf1ef0dadb2a942e52c1"
const
    apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q="

const
    searchBtn = document.getElementById("searchBtn")
const
    cityInput = document.getElementById("cityInput")
async function checkWeather(city) {
    const response = await
    fetch(apiUrl + city + "&appid=" + apiKey)

    const data = await response.json()
    document.querySelector(".city").innerHTML = data.name
    document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + "°C"
    document.getElementById("humidity").innerHTML = data.main.humidity + "%"
    document.getElementById("wind").innerHTML = data.wind.speed + "km/h"

}

searchBtn.addEventListener("click", function () {
    checkWeather(cityInput.value)

})