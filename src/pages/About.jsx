export default function About() {
  return (
    <div className="inner-page">
      <section className="page-intro">
        <span className="eyebrow">THE IDEA BEHIND THE APP</span>
        <h1>
          Weather, made<br />
          <em>easy to understand.</em>
        </h1>
        <p>
          WeatherSphere brings useful weather information
          into one calm, simple space.
        </p>
      </section>

      <section className="about-grid">
        <article className="info-card feature-card">
          <span className="info-symbol">◒</span>
          <span className="eyebrow">OUR PURPOSE</span>
          <h2>A little more clarity for every day.</h2>
          <p>
            WeatherSphere helps people check current conditions
            and plan ahead with information presented clearly.
          </p>
        </article>

        <article className="info-card">
          <span className="info-symbol">⌁</span>
          <h3>Live information</h3>
          <p>
            Weather data is requested from the OpenWeatherMap
            API when a location is selected.
          </p>
        </article>

        <article className="info-card">
          <span className="info-symbol">✳</span>
          <h3>Built with React</h3>
          <p>
            Reusable components and separate pages help keep
            the project organised and easier to maintain.
          </p>
        </article>

        <article className="info-card">
          <span className="info-symbol">◐</span>
          <h3>Your preferences</h3>
          <p>
            Theme, temperature unit and recent locations
            are saved in this browser.
          </p>
        </article>
      </section>

      <p className="about-note">
        WeatherSphere is an educational project. Forecast availability
        depends on the external weather service and an active internet connection.
      </p>
    </div>
  );
}