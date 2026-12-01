function Navbar({ logo, navLinks }) {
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
          <ul className="nav-menu" id="nav-menu">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href}>{link.label}</a>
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
          >
            <i className="fa-solid fa-moon"></i>
          </button>
          <button
            type="button"
            id="mobile-toggle"
            className="mobile-toggle"
            aria-label="Otwórz menu nawigacyjne"
            aria-expanded="false"
          >
            <i className="fa-solid fa-bars"></i>
          </button>
        </div>
      </div>
    </header>
  )
}

export default Navbar
