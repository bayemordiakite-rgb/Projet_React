import React from "react";
import ReactDOM from "react-dom/client";

// Import du router principal
import App from "./App";

// Import du fichier CSS global
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)