// This is the main entry point for the React application where the root component gets mounted to the DOM
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
// Importing global stylesheet that contains all custom CSS variables, component styles, and responsive media query breakpoints
import './index.css'

// Using createRoot API for concurrent rendering features and mounting the entire application inside React StrictMode wrapper
ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
        <App />
    </React.StrictMode>,
)
