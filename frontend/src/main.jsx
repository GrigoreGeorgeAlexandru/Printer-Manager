import React from "react"
import ReactDOM from "react-dom/client"

import App from "./App.jsx"

import "./index.css"

import { Toaster } from "react-hot-toast"


import keycloak from "./auth/keycloak"

import  {AuthProvider}   from "./context/AuthContext";

import  {ReservationProvider}   from "./context/ReservationContext";

import { BrowserRouter } from "react-router-dom";

keycloak
  .init({
    onLoad: "login-required",
    checkLoginIframe: false,
  })
  .then(() => {
    const token = keycloak.token;
    ReactDOM.createRoot(document.getElementById("root")).render(
      <React.StrictMode>
        <Toaster position="top-right" />
    <AuthProvider>
      <ReservationProvider>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </ReservationProvider>
    </AuthProvider>
      </React.StrictMode>
    )

    // TOKEN REFRESH
    setInterval(() => {
      keycloak.updateToken(70)
    }, 60000)
  })
  .catch((err) => {
    console.error("Keycloak init failed", err)
  })