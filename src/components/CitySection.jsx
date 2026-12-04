export default function CitySection({
  title,
  subtitle,
  cities,
  onSelectCity,
  selectedCity
}) {
  return (
    <section className="city-section">
      <div className="section-heading">
        <div>
          <h2>{title}</h2>
          <p>{subtitle}</p>
        </div>
      </div>

      <div className="city-grid">
        {cities.map((city) => (
          <button
            type="button"
            className={`city-card ${
              selectedCity === city.query ? "selected" : ""
            }`}
            key={city.query}
            onClick={() => onSelectCity(city.query)}
            aria-pressed={selectedCity === city.query}
          >
            <span>{city.name}</span>
          </button>
        ))}
      </div>
    </section>
  );
}