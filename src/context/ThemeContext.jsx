import { createContext, useContext, useMemo, useState } from 'react'

const ThemeContext = createContext(null)

const themes = {
  midnight: 'Midnight',
  emerald: 'Emerald',
  solarized: 'Solarized',
}

function ThemeProvider({ children }) {
  const [activeTheme, setActiveTheme] = useState('midnight')

  const value = useMemo(
    () => ({
      activeTheme,
      setActiveTheme,
      themes,
    }),
    [activeTheme],
  )

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  )
}

function useTheme() {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }
  return context
}

export { ThemeProvider, useTheme }
