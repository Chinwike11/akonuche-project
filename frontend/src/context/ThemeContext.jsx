import { createContext, useContext, useEffect, useState } from 'react'

const ThemeContext = createContext(null)
const KEY = 'akonuche-theme'

// Start with the visitor's saved choice; if none, copy their device setting.
function startTheme() {
  try { const s = localStorage.getItem(KEY); if (s === 'light' || s === 'dark') return s } catch { /* ignore */ }
  return 'dark'   // first visit: dark blue. The toggle switches to light and remembers the choice.
}

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(startTheme)
  // Bootstrap (and Tailwind, see tailwind.config.js) restyle everything when <html data-bs-theme> changes.
  useEffect(() => { document.documentElement.setAttribute('data-bs-theme', theme) }, [theme])
  const toggle = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    try { localStorage.setItem(KEY, next) } catch { /* ignore */ }
  }
  return <ThemeContext.Provider value={{ theme, toggle }}>{children}</ThemeContext.Provider>
}
export const useTheme = () => useContext(ThemeContext)
