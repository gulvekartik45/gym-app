import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import "./index.css";

import { FavoritesProvider } from "./context/FavoritesContext";
import { RoutineProvider } from "./context/RoutineContext";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <FavoritesProvider>
        <RoutineProvider>
          <App />
        </RoutineProvider>
      </FavoritesProvider>
    </BrowserRouter>
  </React.StrictMode>
);
