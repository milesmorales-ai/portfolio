import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'

// Notice: No index.css import here anymore!
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)