export default function Forecast({ forecast }) {
  return (
    <section className="forecast-section">
      <div className="section-heading">
        <div>
          <span className="eyebrow">PLAN AHEAD</span>
          <h2>Next five days</h2>
          <p>A quick look at the weather ahead.</p>
        </div>
      </div>

      <div className="forecast-grid">
        {forecast.map((day, index) => {
          const date = new Date(`${day.date}T12:00:00Z`);

          const dayName = index === 0
            ? "Today"
            : date.toLocaleDateString("en-US", {
                weekday: "short",
                timeZone: "UTC"
              });

          return (
            <article className="forecast-card" key={day.date}>
              <span className="forecast-day">{dayName}</span>

              <small>
                {date.toLocaleDateString("en-US", {
                  day: "numeric",
                  month: "short",
                  timeZone: "UTC"
                })}
              </small>

              <img
                src={`https://openweathermap.org/img/wn/${day.weather[0].icon}@2x.png`}
                alt={day.weather[0].description}
              />

              <span className="forecast-condition">
                {day.weather[0].description}
              </span>

              <div className="forecast-temperatures">
                <strong>{Math.round(day.temp_max)}°</strong>
                <span>{Math.round(day.temp_min)}°</span>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}