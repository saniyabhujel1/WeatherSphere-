import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import "./App.css";

function App() {
  const [theme, setTheme] = useState(
    () => localStorage.getItem("weather-theme") || "light"
  );

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("weather-theme", theme);
  }, [theme]);

  return (
    <BrowserRouter>
      <div className="app-shell">
        <Navbar
          theme={theme}
          toggleTheme={() =>
            setTheme((value) => value === "light" ? "dark" : "light")
          }
        />

        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>

        <footer className="site-footer">
          <span className="footer-mark">◒</span>
          <p>WeatherSphere · A clearer view of your day.</p>
          <small>© {new Date().getFullYear()} WeatherSphere</small>
        </footer>
      </div>
    </BrowserRouter>
  );
}

export default App;