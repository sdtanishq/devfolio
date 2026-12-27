import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import AboutContext from './context/AboutContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <AboutContext>
        <App />
      </AboutContext>
    </BrowserRouter>
  </StrictMode>,
)
