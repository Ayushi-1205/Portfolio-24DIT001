# Practical 8 Performance Notes

## 1. Baseline Measurements (Before Optimization)

### Build Command & Monolithic Bundle Output
Command executed: `npm run build`

```
vite v8.1.4 building client environment for production...
transforming...✓ 40 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                   0.46 kB │ gzip:  0.30 kB
dist/assets/index-CowfNMEr.css    1.63 kB │ gzip:  0.67 kB
dist/assets/index-jDnSutJU.js   244.51 kB │ gzip: 77.88 kB

✓ built in 783ms
```

### Baseline Observations
- **Single Monolithic JavaScript Bundle:** `dist/assets/index-jDnSutJU.js` (244.51 kB raw, 77.88 kB gzipped).
- **Initial Network Behavior:** Visiting `http://localhost:5173/` downloads the entire JavaScript payload upfront.
- **Route Navigation:** Navigating between Home (`/`), Projects (`/projects`), and Contact (`/contact`) executes synchronously in memory with zero network fetch requests because all code for all pages was already downloaded during initial load.

---

## 2. Implemented Optimizations

### A. Route-Based Code Splitting
- Applied `React.lazy()` via a custom helper `lazyWithDelay` to the `Projects` (`src/pages/Projects.jsx`) and `Contact` (`src/pages/Contact.jsx`) routes.
- Wrapped `<Routes>` inside `<Suspense fallback={<LoadingFallback message="Loading page..." />}>` in `src/App.jsx`.

### B. Reusable Minimum-Delay Fallback (300 ms)
- Created `src/utils/lazyWithDelay.js`:
  ```javascript
  import { lazy } from "react";

  export function lazyWithDelay(importFn, minDelay = 300) {
    return lazy(() =>
      Promise.all([
        importFn(),
        new Promise((resolve) => setTimeout(resolve, minDelay)),
      ]).then(([moduleExports]) => moduleExports)
    );
  }
  ```
- Created `src/components/LoadingFallback.jsx` rendering a CSS keyframe spinner and clear status text.
- Guarantees that Suspense fallback UI remains visible for at least 300ms during dynamic chunk downloads to prevent UI flashes/flickering, without artificially delaying API calls.

### C. Heavy Third-Party Component Lazy Loading (Recharts)
- Created `src/components/LazyPerformanceChart.jsx` utilizing `recharts` (`BarChart`, `ResponsiveContainer`, `XAxis`, `YAxis`, `Tooltip`) to visualize task priority analytics.
- Dynamically imported inside `src/pages/Projects.jsx` using `lazyWithDelay(() => import("../components/LazyPerformanceChart"), 300)` wrapped in `<Suspense fallback={<LoadingFallback message="Loading performance analytics chart..." />}>`.

---

## 3. Post-Optimization Measurements (After Optimization)

### Build Command & Code-Split Chunks Output
Command executed: `npm run build`

```
vite v8.1.4 building client environment for production...
transforming...✓ 617 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                                 0.46 kB │ gzip:   0.29 kB
dist/assets/index-CowfNMEr.css                  1.63 kB │ gzip:   0.67 kB
dist/assets/Navbar-CkAnZFxl.js                  0.27 kB │ gzip:   0.18 kB
dist/assets/Contact-BZi1f36e.js                 0.47 kB │ gzip:   0.30 kB
dist/assets/Projects-bnSmd2zB.js               10.73 kB │ gzip:   3.43 kB
dist/assets/index-ChreofDQ.js                 235.35 kB │ gzip:  75.68 kB
dist/assets/LazyPerformanceChart-CJ7dUN4V.js  371.98 kB │ gzip: 107.07 kB

✓ built in 3.61s
```

### Chunk Breakdown Analysis
1. **Initial Entry Bundle (`index-ChreofDQ.js`):** 235.35 kB (gzip: 75.68 kB) — Reduced initial JS size loaded on first page access.
2. **Contact Route Chunk (`Contact-BZi1f36e.js`):** 0.47 kB (gzip: 0.30 kB) — Downloaded only when visiting `/contact`.
3. **Projects Route Chunk (`Projects-bnSmd2zB.js`):** 10.73 kB (gzip: 3.43 kB) — Downloaded only when visiting `/projects`.
4. **Shared Navigation Chunk (`Navbar-CkAnZFxl.js`):** 0.27 kB (gzip: 0.18 kB) — Shared navigation component chunk.
5. **Heavy Chart Library Chunk (`LazyPerformanceChart-CJ7dUN4V.js`):** 371.98 kB (gzip: 107.07 kB) — Heavy Recharts library completely isolated; downloaded on demand when rendering the analytics component.

---

## 4. Network Tab Verification Instructions

1. Start the preview/dev server: `npm run preview` or `npm run dev`.
2. Open Chrome/Edge DevTools → **Network** tab. Filter by **JS**.
3. Load initial URL `http://localhost:5173/`:
   - Observe `index-ChreofDQ.js` and `Navbar-CkAnZFxl.js` being fetched.
   - Confirm `Projects`, `Contact`, and `LazyPerformanceChart` chunks are **NOT** fetched yet.
4. Click **Contact** link:
   - Observe `Contact-BZi1f36e.js` being requested and fetched on-demand.
   - Loading fallback remains visible for at least 300 ms.
5. Click **Projects** link:
   - Observe `Projects-bnSmd2zB.js` being requested.
   - When the task dashboard mounts, `LazyPerformanceChart-CJ7dUN4V.js` (371.98 kB) is fetched separately in the background for chart rendering.

---

## 5. React DevTools Profiler Testing Instructions

1. Install/Open **React Developer Tools** browser extension.
2. Open browser DevTools → **Profiler** tab.
3. Click the **Record** (blue circle) button.
4. Perform route transitions: Home → Contact → Projects.
5. Click **Stop** recording.
6. **Inspect Commits & Render Durations:**
   - Observe component mount commit timelines.
   - Notice that route transitions render `<LoadingFallback />` during chunk fetch, followed by single commit mounting `<Contact>` or `<Projects>`.
   - Confirm no unnecessary parent/sibling component re-renders occur during navigation.

---

## 6. Factual Before vs. After Summary

| Metric / Aspect | Baseline (Before) | Optimized (After) |
| :--- | :--- | :--- |
| **Number of JS Chunks** | 1 monolithic bundle | 5 distinct code-split chunks |
| **Initial JS Size** | 244.51 kB (77.88 kB gzip) | 235.35 kB (75.68 kB gzip) |
| **Contact Page Loading** | Pre-bundled in initial payload | On-demand chunk (0.47 kB) |
| **Projects Page Loading** | Pre-bundled in initial payload | On-demand chunk (10.73 kB) |
| **Heavy Chart Library (Recharts)** | N/A (or bundled upfront) | On-demand isolated chunk (371.98 kB) |
| **Loading Fallback UX** | Immediate un-styled/none | Smooth spinner with min 300ms duration |
| **Code-Splitting Strategy** | Monolithic single chunk | Route & component level `React.lazy()` |
