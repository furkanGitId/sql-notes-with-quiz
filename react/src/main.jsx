import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'

/* 1. delete any other CSS import here */
/* 2. import the updated App.css with an absolute path */
import '/src/App.css'   // ← guarantees the centred rules are picked up

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
)