import React from "react";
import ReactDOM from "react-dom/client";

import App from "./App";
import { ReadingPreferencesProvider } from "./contexts/ReadingPreferencesContext";
import "./i18n";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    <ReadingPreferencesProvider>
      <App />
    </ReadingPreferencesProvider>
  </React.StrictMode>,
);
