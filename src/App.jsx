import React, { useState, useEffect, lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";
import NotFound from "./components/portfolio/NotFound";
import AnimePortfolio from "./anime/AnimePortfolio";

// The classic site is only fetched when someone opens /classic.
const ClassicPortfolio = lazy(() => import("./components/portfolio/ClassicPortfolio"));

// ── App root with router ──────────────────────────────────────────────────────
function App() {
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem("theme");
    return saved ? saved === "dark" : true; // default: dark
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
    localStorage.setItem("theme", isDark ? "dark" : "light");
  }, [isDark]);

  const toggleTheme = () => setIsDark((prev) => !prev);

  return (
    <BrowserRouter>
      {/* Keyboard users get to skip the nav on every page load. Hidden until focused;
          the first Tab stop on the document. */}
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <Routes>
        {/* Anime swordsman experience (three.js) */}
        <Route path="/" element={<AnimePortfolio />} />

        {/* Original portfolio */}
        <Route
          path="/classic"
          element={
            <Suspense fallback={null}>
              <ClassicPortfolio isDark={isDark} toggleTheme={toggleTheme} />
            </Suspense>
          }
        />

        {/* 404 — catches every unmatched route */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
