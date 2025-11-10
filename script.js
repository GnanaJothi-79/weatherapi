const apiKey = "caa18ceedcd27c71b33274b7bdf91bcc"; // 🔑 Get from https://openweathermap.org/api

function getWeather() {
  const city = document.getElementById("city").value;
  const result = document.getElementById("result");

  if (!city) return alert("Enter a city name!");

  fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`)
    .then(res => res.json())
    .then(data => {
      if (data.cod === "404") {
        result.innerHTML = "<p>City not found!</p>";
        return;
      }
      result.innerHTML = `
        <h3>${data.name}, ${data.sys.country}</h3>
        <p>🌡️ Temp: ${data.main.temp}°C</p>
        <p>💨 Wind: ${data.wind.speed} m/s</p>
        <p>☁️ Condition: ${data.weather[0].description}</p>
      `;
    })
    .catch(() => result.innerHTML = "<p>Error fetching data!</p>");
}
