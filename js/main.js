var searchInput = document.getElementById('search');
var submitButton = document.getElementById('submit');

var weatherList = [];

async function getWeather() {
    try {
        var response = await fetch('https://api.weatherapi.com/v1/forecast.json?key=8ee5c7cb009b4c8d87e231459252810&q=' + searchInput.value + '&days=3&aqi=yes&alerts=no');
        var data = await response.json();
        weatherList.push(data);
        console.log(data);
    } catch (err) {
        console.log(err);

    } finally {
        console.log('Search done');
        displayWeather(data);
    }
}

function displayWeather(data) {
    var months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    var days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

    let forecastHTML = "";

    for (var i = 0; i < data.forecast.forecastday.length; i++) {

        var dateObj = new Date(data.forecast.forecastday[i].date);

        var dayName = days[dateObj.getDay()];
        var dayNumber = dateObj.getDate();
        var monthName = months[dateObj.getMonth()];

        var todayClass = (i === 0) ? "today" : "";

        forecastHTML += `
        <div class="col-md-4 forecast-card ${todayClass}">
            <div class="forecast-header d-flex justify-content-between p-2 w-100">
                <div class="day">${dayName}</div>
                <div class="date">${dayNumber} ${monthName}</div>
            </div>
            <div class="forecast-content p-3">
                <div class="location">${i === 0 ? data.location.name : ""}</div>
                <div class="degree">
                    <div class="num">${data.forecast.forecastday[i].day.avgtemp_c}<sup>°</sup>C</div>
                    <div class="forecast-icon w-100">
                        <img src="https://${data.forecast.forecastday[i].day.condition.icon}" width="90">
                    </div>
                </div>
                <div class="custom">${data.forecast.forecastday[i].day.condition.text}</div>
                ${i === 0 ? `
                    <span class="pe-2"><img src="./img/icon-umberella.png" alt="" class="pe-2">${data.forecast.forecastday[0].day.daily_chance_of_rain}%</span>
                    <span class="pe-2"><img src="./img/icon-wind.png" alt="" class="pe-2">${data.forecast.forecastday[0].day.maxwind_kph}km/h</span>
                    <span class="pe-2"><img src="./img/icon-compass.png" alt="" class="pe-2">${data.current.wind_dir}</span>
                ` : ""}
            </div>
        </div>`;
    }

    rowData.innerHTML = forecastHTML;
}

submitButton.addEventListener('click', getWeather);

searchInput.addEventListener('keyup', function (e) {
    if (e.key === 'Enter') {
        getWeather();
    }
})

window.onload = function () {
    if (navigator.geolocation) {
        setTimeout(() => {
            navigator.geolocation.getCurrentPosition(getLocationSuccess, getIpLocation);
        }, 200)

    } else {
        console.log('Location not found');
        defaultCity();
    }
}

async function getLocationSuccess(position) {
    var lat = position.coords.latitude;
    var lon = position.coords.longitude;

    try {
        var response = await fetch(`https://api.weatherapi.com/v1/search.json?key=8ee5c7cb009b4c8d87e231459252810&q=${lat},${lon}`);
        var data = await response.json();
        console.log('locat' + data);
        if (data.length > 0) {
            searchInput.value = data[0].name;
            getWeather();
        }
    } catch (err) {
        console.log('GPS location failed: ' + err);
        getIpLocation();
    }
}

async function getIpLocation() {
    try {
        var response = await fetch('https://ipinfo.io/json?token=49b23996291fdc');
        var data = await response.json();

        if (data.city) {
            searchInput.value = data.city;
            getWeather();
        } else {
            console.log('IP location failed');

            defaultCity();
        }
    } catch (err) {
        console.log('IP location failed: ' + err);
        defaultCity();
    }
}

function defaultCity() {
    searchInput.value = 'Alexandria';
    getWeather();
}