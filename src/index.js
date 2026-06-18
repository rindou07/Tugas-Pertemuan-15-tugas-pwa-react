import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";
import reportWebVitals from "./reportWebVitals";
// 1. Tambahkan import ini sesuai panduan modul
import * as serviceWorkerRegistration from "./serviceWorkerRegistration";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);

// 2. Ubah baris ini untuk mengaktifkan Service Worker (PWA)
serviceWorkerRegistration.register();

// Perekam performa bawaan (bisa tetap dibiarkan)
reportWebVitals();
