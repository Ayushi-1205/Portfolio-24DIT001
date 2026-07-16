import { Routes, Route } from "react-router-dom";
import { useState } from "react";

import Home from "./pages/Home";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

function App() {

  const [showInfo, setShowInfo] = useState(false);

  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={darkMode ? "dark" : " "}>

      <button
        onClick={() => setDarkMode(!darkMode)}
      >
        Toggle Theme
      </button>

      <button
        onClick={() => setShowInfo(!showInfo)}
      >
        Toggle Info
      </button>

      {showInfo && (
        <p>
          This text is shown using useState.
        </p>
      )}

      <Routes>

        <Route path="/" element={<Home />} />

        <Route
          path="/projects"
          element={<Projects />}
        />

        <Route
          path="/contact"
          element={<Contact />}
        />

        <Route
          path="*"
          element={<NotFound />}
        />

      </Routes>

    </div>
  );
}

export default App;