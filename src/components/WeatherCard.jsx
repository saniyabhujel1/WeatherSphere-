export default function WeatherCard({ weather, unit }) {
  if (!weather) return null;

  const degree = unit === "metric" ? "°C" : "°F";
  const windUnit = unit === "metric" ? "m/s" : "mph";

  const localTime = (stamp) =>
    new Date((stamp + weather.timezone) * 1000).toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      timeZone: "UTC"
    });

  const metrics = [
    ["Humidity", `${weather.main.humidity}%`, "💧"],
    ["Wind speed", `${weather.wind.speed} ${windUnit}`, "〰"],
    ["Pressure", `${weather.main.pressure} hPa`, "◉"],
    ["Visibility", `${(weather.visibility / 1000).toFixed(1)} km`, "◎"],
    ["Sunrise", localTime(weather.sys.sunrise), "↗"],
    ["Sunset", localTime(weather.sys.sunset), "↘"]
  ];

  return (
    <section className="weather-panel">

      <div className="weather-panel-top">
        <div>
          <span className="live-label"><i /> LIVE CONDITIONS</span>

          <h2>
            {weather.name}
            <span>, {weather.sys.country}</span>
          </h2>

          <p className="weather-description">
            {weather.weather[0].description}
          </p>

          <div className="temperature-display">
            {Math.round(weather.main.temp)}
            <span>{degree}</span>
          </div>

          <p className="feels-like">
            Feels like {Math.round(weather.main.feels_like)}{degree}
          </p>
        </div>

        <div className="weather-art">
          <img
            src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@4x.png`}
            alt={weather.weather[0].description}
          />
          <span>NOW</span>
        </div>
      </div>

      <div className="weather-summary">
        <div>
          <small>Today's high</small>
          <strong>{Math.round(weather.main.temp_max)}{degree}</strong>
        </div>

        <div>
          <small>Today's low</small>
          <strong>{Math.round(weather.main.temp_min)}{degree}</strong>
        </div>

        <div>
          <small>Conditions</small>
          <strong>{weather.weather[0].description}</strong>
        </div>
      </div>

      <div className="metric-grid">
        {metrics.map(([label, value, icon]) => (
          <div className="metric-card" key={label}>
            <span className="metric-icon">{icon}</span>
            <span className="metric-label">{label}</span>
            <strong>{value}</strong>
          </div>
        ))}
      </div>

    </section>
  );
}