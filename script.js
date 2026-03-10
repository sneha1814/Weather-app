const API_KEY = "eda2f2617d65b1b87ee9648657ee4108

async function getWeather() {

  const city = document.getElementById("city-input").value;

  if (city === "") {
    alert("Please enter a city name");
    return;
  }

  try {

    const res = await fetch(
      `https://api.weatherstack.com/current?access_key=${API_KEY}&query=${city}`
    );

    const data = await res.json();

    console.log(data); // helps debugging

    if (data.success === false) {
      alert("Error: " + data.error.info);
      return;
    }

    document.getElementById("temp").textContent =
      "Temperature: " + data.current.temperature + "°C";

    document.getElementById("desc").textContent =
      "Weather: " + data.current.weather_descriptions[0];

  } catch (error) {
    alert("Failed to fetch weather data");
  }
}