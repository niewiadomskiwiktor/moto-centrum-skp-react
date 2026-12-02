import { useState } from 'react'

function Navbar({ logo, navLinks, isDark, onToggleTheme }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const handleToggleMenu = () => {
    setIsMenuOpen((prev) => !prev)
  }

  const handleCloseMenu = () => {
    setIsMenuOpen(false)
  }

  return (
    <header className="navbar" id="navbar">
      <div className="container nav-container">
        <div className="logo">
          <a href={logo.href}>
            <img
              src={logo.src}
              alt={logo.alt}
              className="logo-img"
              width={logo.width}
              height={logo.height}
            />
          </a>
        </div>

        <nav>
          <ul
            className={`nav-menu${isMenuOpen ? ' active' : ''}`}
            id="nav-menu"
          >
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} onClick={handleCloseMenu}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="nav-controls">
          <button
            type="button"
            id="theme-toggle"
            className="theme-btn"
            aria-label="Zmień motyw strony"
            onClick={onToggleTheme}
          >
            <i className={`fa-solid ${isDark ? 'fa-sun' : 'fa-moon'}`}></i>
          </button>
          <button
            type="button"
            id="mobile-toggle"
            className="mobile-toggle"
            aria-label="Otwórz menu nawigacyjne"
            aria-expanded={isMenuOpen}
            onClick={handleToggleMenu}
          >
            <i className={`fa-solid ${isMenuOpen ? 'fa-xmark' : 'fa-bars'}`}></i>
          </button>
        </div>
      </div>
    </header>
  )
}

export default Navbar
