function Contact({ sectionTitle, formTitle, mapEmbedUrl, mapTitle }) {
  return (
    <section className="section-padding" id="kontakt">
      <div className="container">
        <h2 className="section-title">{sectionTitle}</h2>
        <div className="contact-grid">
          <div className="contact-form-container">
            <h3>{formTitle}</h3>
            <form id="contact-form" noValidate>
              <div className="form-group">
                <label htmlFor="name">Imię i Nazwisko *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder="np. Jan Kowalski"
                  required
                />
                <span className="error-msg" id="name-error"></span>
              </div>

              <div className="form-group">
                <label htmlFor="phone">Numer telefonu *</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  placeholder="np. 600111222"
                  required
                />
                <span className="error-msg" id="phone-error"></span>
              </div>

              <div className="form-group">
                <label htmlFor="email">Adres E-mail *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="np. jan@example.com"
                  required
                />
                <span className="error-msg" id="email-error"></span>
              </div>

              <div className="form-group">
                <label htmlFor="message">Wiadomość / Uwagi *</label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  placeholder="Opisz swoje zapytanie lub preferowany termin..."
                  required
                ></textarea>
                <span className="error-msg" id="message-error"></span>
              </div>

              <button type="submit" className="btn btn-primary w-100">
                Wyślij wiadomość
              </button>
              <div id="form-status" className="form-status"></div>
            </form>
          </div>

          <div className="contact-map">
            <iframe
              src={mapEmbedUrl}
              title={mapTitle}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
