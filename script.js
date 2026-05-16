const apiKey = "b3ced573ba94fab3226ba06475e25b2e";

// 🌙 DARK MODE
const toggleBtn = document.getElementById("themeToggle");

toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    toggleBtn.textContent = "☀️ Light Mode";
  } else {
    toggleBtn.textContent = "🌙 Dark Mode";
  }
});

// 🌤️ WEATHER FUNCTION
async function getWeather() {

  const city = document.getElementById("cityInput").value.trim();
  const loading = document.getElementById("loading");
  const result = document.getElementById("weatherResult");

  // ❌ empty check
  if (city === "") {
    alert("Please enter a city name");
    return;
  }

  try {

    // ⏳ show loading
    loading.classList.remove("hidden");
    result.innerHTML = "";

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    const response = await fetch(url);
    const data = await response.json();

    loading.classList.add("hidden");

    // ❌ FIXED ERROR CHECK
    if (data.cod != 200) {
      result.innerHTML = `
        <p>❌ City not found. Try again.</p>
      `;
      return;
    }

    const temp = data.main.temp;
    const weather = data.weather[0].description;
    const humidity = data.main.humidity;
    const wind = data.wind.speed;
    const icon = data.weather[0].icon;

    result.innerHTML = `
      <h2>📍 ${city}</h2>
      <img src="https://openweathermap.org/img/wn/${icon}@2x.png">
      <p>🌡️ Temperature: ${temp}°C</p>
      <p>☁️ Weather: ${weather}</p>
      <p>💧 Humidity: ${humidity}%</p>
      <p>🌬️ Wind Speed: ${wind} m/s</p>
    `;

  } catch (error) {
    loading.classList.add("hidden");
    result.innerHTML = "⚠️ Error fetching data";
  }
}