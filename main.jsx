// main.jsx — The entry point of your entire React app
// This is the FIRST file that runs

import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'  // Global styles loaded once here

// ReactDOM.createRoot finds the <div id="root"> in index.html
// and tells React to take control of it
// StrictMode helps catch bugs during development (has no effect in production)
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
