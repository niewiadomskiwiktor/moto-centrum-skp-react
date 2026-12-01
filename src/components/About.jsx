function About({ about, contact }) {
  return (
    <section className="section-padding" id="o-nas">
      <div className="container">
        <div className="about-grid align-start">
          <div className="about-text">
            <h2 className="section-title left-align">{about.title}</h2>
            {about.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}

            <div className="about-features">
              {about.features.map((feature, index) => (
                <div className="feature-item" key={index}>
                  <i className="fa-solid fa-check"></i>
                  <span>{feature}</span>
                </div>
              ))}
            </div>

            <div className="about-highlight">
              <i className={`${about.highlight.icon} highlight-icon`}></i>
              <div>
                <h4>{about.highlight.title}</h4>
                <p>{about.highlight.description}</p>
              </div>
            </div>
          </div>

          <div className="contact-info-card">
            <img
              src={contact.cardImage}
              alt={contact.cardImageAlt}
              className="contact-card-img"
            />
            <h3>{contact.cardTitle}</h3>

            <div className="info-item">
              <i className="fa-regular fa-clock"></i>
              <div>
                <h4>{contact.openingHoursTitle}</h4>
                {contact.openingHours.map((line, index) => (
                  <p key={index}>{line}</p>
                ))}
              </div>
            </div>

            <div className="info-item">
              <i className="fa-solid fa-location-dot"></i>
              <div>
                <h4>{contact.locationTitle}</h4>
                <p>
                  {contact.addressLines[0]}
                  <br />
                  {contact.addressLines[1]}
                </p>
              </div>
            </div>

            <div className="info-item">
              <i className="fa-solid fa-phone"></i>
              <div>
                <h4>{contact.phoneTitle}</h4>
                <a href={contact.phoneHref}>{contact.phoneDisplay}</a> (
                {contact.diagnosticianName})
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
