import { NavLink } from 'react-router-dom'
import { useTheme } from '../context/ThemeContext'

const navItems = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About Me' },
  { to: '/contact', label: 'Contact Me' },
]

function Navbar() {
  const { activeTheme, setActiveTheme, themes } = useTheme()

  return (
    <header className="navbar-wrapper">
      <nav className="navbar">
        <h1 className="site-brand">Ian Corpuz Portfolio</h1>
        <div className="nav-controls">
          <label className="theme-picker-label" htmlFor="theme-picker">
            Theme
          </label>
          <select
            id="theme-picker"
            className="theme-picker"
            value={activeTheme}
            onChange={(event) => setActiveTheme(event.target.value)}
          >
            {Object.entries(themes).map(([themeKey, themeName]) => (
              <option key={themeKey} value={themeKey}>
                {themeName}
              </option>
            ))}
          </select>
        </div>
        <div className="nav-links">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `nav-link${isActive ? ' nav-link-active' : ''}`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </div>
      </nav>
    </header>
  )
}

export default Navbar
