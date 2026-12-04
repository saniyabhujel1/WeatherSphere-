const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
const BASE_URL = "https://api.openweathermap.org/data/2.5";

async function request(endpoint) {
  if (!API_KEY) {
    throw new Error("Weather API key is missing.");
  }

  const response = await fetch(
    `${BASE_URL}/${endpoint}&appid=${API_KEY}`
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Unable to load weather.");
  }

  return data;
}

export async function getWeather(city, unit = "metric") {
  const query = encodeURIComponent(city);

  const [weather, forecast] = await Promise.all([
    request(`weather?q=${query}&units=${unit}`),
    request(`forecast?q=${query}&units=${unit}`)
  ]);

  const groups = {};

  forecast.list.forEach((item) => {
    const date = item.dt_txt.split(" ")[0];
    (groups[date] ||= []).push(item);
  });

  const dailyForecast = Object.values(groups).slice(0, 5).map((items) => {
    const midday =
      items.find((item) => item.dt_txt.includes("12:00:00")) ||
      items[Math.floor(items.length / 2)];

    return {
      date: midday.dt_txt.split(" ")[0],
      temp_max: Math.max(...items.map((i) => i.main.temp_max)),
      temp_min: Math.min(...items.map((i) => i.main.temp_min)),
      weather: midday.weather
    };
  });

  return { weather, forecast: dailyForecast };
}