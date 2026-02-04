import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

console.log("Main.jsx is executing...");

try {
    const root = ReactDOM.createRoot(document.getElementById('root'));
    root.render(
        <React.StrictMode>
            <App />
        </React.StrictMode>,
    );
    console.log("React mounted successfully.");
} catch (error) {
    console.error("React mount failed:", error);
    document.body.innerHTML = '<h1 style="color: white">Critical Error: React failed to mount. Check console.</h1>';
}
