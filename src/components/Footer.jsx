function Footer({ brand, quickLinksTitle, quickLinks, workshop, contact, copyright }) {
  return (
    <footer>
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col">
            <h3>{brand.title}</h3>
            <p>{brand.description}</p>
          </div>

          <div className="footer-col">
            <h3>{quickLinksTitle}</h3>
            <ul className="footer-links">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h3>{workshop.title}</h3>
            <p className="mb-1" style={{ fontSize: '0.9rem' }}>
              {workshop.description}
            </p>
            <a
              href={workshop.linkHref}
              target="_blank"
              rel="noopener noreferrer"
              className="top-bar-link"
              style={{ color: 'var(--clr-accent-blue)', fontWeight: 600 }}
            >
              {workshop.linkLabel} &rarr;
            </a>
          </div>

          <div className="footer-col">
            <h3>{contact.title}</h3>
            <ul className="footer-links">
              {contact.items.map((item) => (
                <li key={item.id}>
                  <i className={item.icon}></i> {item.text}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>{copyright}</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
