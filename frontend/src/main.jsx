import React from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import 'bootstrap/dist/css/bootstrap.min.css'   // 1) Bootstrap: ready-made components
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import './styles/tailwind.css'                  // 2) Tailwind: utility classes (all start with tw-)
import './styles/custom.css'                    // 3) Our blue brand, loader, hero and animations
import App from './App.jsx'
import { AuthProvider } from './context/AuthContext.jsx'
import { ThemeProvider } from './context/ThemeContext.jsx'

createRoot(document.getElementById('root')).render(
  <ThemeProvider>
    <HashRouter>
      <AuthProvider><App /></AuthProvider>
    </HashRouter>
  </ThemeProvider>
)
