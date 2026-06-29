import React from "react";
import ReactDOM from "react-dom/client";

import {
    BrowserRouter,
    Routes,
    Route
} from "react-router-dom";

import App from "./App";
import History from "./pages/History";

import "bootstrap/dist/css/bootstrap.min.css";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(

    <BrowserRouter>

        <Routes>

            <Route
                path="/"
                element={<App />}
            />

            <Route
                path="/history"
                element={<History />}
            />

        </Routes>

    </BrowserRouter>

);