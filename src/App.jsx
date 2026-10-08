import { Routes, Route } from "react-router-dom";
import { useState, Suspense } from "react";
import { lazyWithDelay } from "./utils/lazyWithDelay";
import LoadingFallback from "./components/LoadingFallback";

import Home from "./Pages/Home";
import NotFound from "./Pages/NotFound";

// Route-based Code Splitting using lazyWithDelay (min 300ms delay to prevent flicker)
const Projects = lazyWithDelay(() => import("./Pages/Projects"), 300);
const Contact = lazyWithDelay(() => import("./Pages/Contact"), 300);

function App() {
  const [showInfo, setShowInfo] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={darkMode ? "dark" : " "}>
      <button onClick={() => setDarkMode(!darkMode)}>
        Toggle Theme
      </button>

      <Suspense fallback={<LoadingFallback message="Loading page..." />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </div>
  );
}

export default App;