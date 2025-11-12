const apiKey = "7d47d8123d1dc511fa76a177360441c1";
const apiUrl =
	"https://api.openweathermap.org/data/2.5/weather?lang=ru&units=metric&q=";

const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");
const weatherIcon = document.querySelector(".weather-icon");
const bodyStyle = document.querySelector("body");
const weatherDescription = document.querySelector(".weather-discription");

async function checkWeather(city) {
	const response = await fetch(apiUrl + city + `&appid=${apiKey}`);

	if (response.status == 404) {
		document.querySelector(".error").style.display = "block";
		document.querySelector(".weather-box").style.display = "none";
	} else {
		const data = await response.json();

		const weatherArrDescription = data.weather[0].description;
		weatherDescription.innerHTML =
			weatherArrDescription.charAt(0).toUpperCase() +
			weatherArrDescription.slice(1);
		document.querySelector(".temp").innerHTML =
			Math.round(data.main.temp) + `&#8451`;
		document.querySelector(".humidity").innerHTML =
			data.main.humidity + `%`;
		document.querySelector(".wind").innerHTML = data.wind.speed + ` км/ч`;

		if (data.weather[0].main == "Clouds") {
			weatherIcon.src = "./images/clouds.png";
			bodyStyle.style.backgroundImage = "url('./images/clouds-bg.jpg')";
		}

		if (data.weather[0].main == "Clear") {
			weatherIcon.src = "./images/clear.png";
			bodyStyle.style.backgroundImage = "url('./images/clear-bg.jpg')";
		}

		if (data.weather[0].main == "Rain") {
			weatherIcon.src = "./images/rain.png";
			bodyStyle.style.backgroundImage = "url('./images/rain-bg.jpg')";
		}

		if (data.weather[0].main == "Drizzle") {
			weatherIcon.src = "./images/drizzle.png";
			bodyStyle.style.background = "url('./images/clear-bg.jpg')";
		}

		if (data.weather[0].main == "Mist") {
			weatherIcon.src = "./images/mist.png";
			bodyStyle.style.backgroundImage = "url('./images/mist-bg.jpg')";
		}

		if (data.weather[0].main == "Snow") {
			weatherIcon.src = "./images/snow.png";
			bodyStyle.style.backgroundImage = "url('./images/snow-bg.jpg')";
		}

    document.querySelector(".weather-box").style.display = "block";
    document.querySelector(".error").style.display = "none";
	}
}

searchBtn.addEventListener("click", () => {
	checkWeather(searchBox.value);
});
