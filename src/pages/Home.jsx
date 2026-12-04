import { useEffect, useState } from "react";
import CitySection from "../components/CitySection";
import WeatherCard from "../components/WeatherCard";
import Forecast from "../components/Forecast";
import { nationalCities, internationalCities } from "../data/locations";
import { getWeather } from "../services/weatherApi";

const allCities = [...nationalCities, ...internationalCities];

export default function Home() {
  const [city, setCity] = useState(() => {
    const savedCity = localStorage.getItem("weather-city");

    return allCities.some((item) => item.query === savedCity)
      ? savedCity
      : "Kathmandu,NP";
  });

  const [unit, setUnit] = useState(
    () => localStorage.getItem("weather-unit") || "metric"
  );

  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    localStorage.setItem("weather-city", city);
    localStorage.setItem("weather-unit", unit);

    let active = true;

    async function fetchWeather() {
      setLoading(true);
      setError("");

      try {
        const data = await getWeather(city, unit);

        if (!active) return;

        setWeather(data.weather);
        setForecast(data.forecast);
      } catch (err) {
        if (!active) return;

        setWeather(null);
        setForecast([]);
        setError(err.message || "Unable to load weather information.");
      } finally {
        if (active) setLoading(false);
      }
    }

    fetchWeather();

    return () => {
      active = false;
    };
  }, [city, unit]);

  const chooseCity = (selectedCity) => {
    setCity(selectedCity);
  };

  return (
    <div className="home-page">

      {/* Welcome section */}
      <section className="intro-section">
        <div className="intro-copy">
          <span className="eyebrow">
            YOUR DAILY WEATHER COMPANION
          </span>

          <h1>
            See the day
            <br />
            <em>more clearly.</em>
          </h1>

          <p>
            Real-time weather conditions and forecasts
            for cities around the world.
          </p>
        </div>

        <div className="intro-orbit" aria-hidden="true">
          <div className="orbit-sun">☼</div>
          <span className="orbit-dot dot-one" />
          <span className="orbit-dot dot-two" />
          <span className="orbit-ring" />
        </div>
      </section>

      {/* Temperature selection */}
      <section className="search-and-units">
        <div className="unit-switch" aria-label="Temperature unit">
          <button
            className={unit === "metric" ? "active" : ""}
            onClick={() => setUnit("metric")}
            type="button"
          >
            °C
          </button>

          <button
            className={unit === "imperial" ? "active" : ""}
            onClick={() => setUnit("imperial")}
            type="button"
          >
            °F
          </button>
        </div>
      </section>

      {/* Available cities */}
      <div className="location-heading">
        <span className="eyebrow">EXPLORE LOCATIONS</span>
        <h2>Weather around the world</h2>
        <p>Choose a city to check its latest weather conditions.</p>
      </div>

      <CitySection
        title="Across Nepal"
        subtitle="Explore weather in different cities of Nepal."
        cities={nationalCities}
        onSelectCity={chooseCity}
        selectedCity={city}
      />

      <CitySection
        title="Around the world"
        subtitle="Discover weather in international destinations."
        cities={internationalCities}
        onSelectCity={chooseCity}
        selectedCity={city}
      />

      {/* Weather information */}
      <section className="weather-results">
        {loading && (
          <div className="state-panel">
            <span className="loader" />
            <strong>Gathering the latest weather...</strong>
            <p>Please wait while we update the weather information.</p>
          </div>
        )}

        {error && (
          <div className="state-panel error-panel">
            <strong>Unable to load weather.</strong>
            <p>{error}</p>

            <button
              type="button"
              onClick={() => setCity("Kathmandu,NP")}
            >
              Back to Kathmandu
            </button>
          </div>
        )}

        {!loading && !error && weather && (
          <>
            <WeatherCard weather={weather} unit={unit} />

            <Forecast forecast={forecast} unit={unit} />
          </>
        )}
      </section>
    </div>
  );
}