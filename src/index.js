import React from "react";
import ReactDOM from "react-dom/client";

// Third-party styles and local global styles are loaded once at the entry point.
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "@fontsource/orbitron";
import "@fontsource/exo-2";
import "@fontsource/audiowide";
import "@fontsource/rajdhani";
import "./index.css";
import "./Global.css";

import App from "./App";
import reportWebVitals from "./reportWebVitals";

const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error("Application root element was not found.");
}

// Create the React 19 root and keep StrictMode enabled during development.
const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// Optional: pass a callback to reportWebVitals to collect Core Web Vitals.
reportWebVitals();
