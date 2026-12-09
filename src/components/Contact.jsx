import { useEffect, useState } from 'react'

const INITIAL_FORM_DATA = {
  name: '',
  phone: '',
  email: '',
  message: '',
}

const INITIAL_ERRORS = {
  name: '',
  phone: '',
  email: '',
  message: '',
}

const INITIAL_STATUS = {
  type: '',
  text: '',
}

const ERROR_MESSAGES = {
  name: 'Wpisz poprawne imię i nazwisko (min. 3 litery, bez cyfr).',
  phone: 'Wprowadź poprawny 9-cyfrowy numer telefonu.',
  email: 'Wprowadź poprawny adres e-mail.',
  message: 'Wiadomość musi mieć co najmniej 10 znaków.',
}

function validateField(name, value) {
  const trimmed = value.trim()

  switch (name) {
    case 'name': {
      const hasDigits = /\d/.test(trimmed)
      const validChars = /^[a-zA-ZąćęłńóśźżĄĆĘŁŃÓŚŹŻ\s-]+$/.test(trimmed)
      return trimmed.length >= 3 && !hasDigits && validChars
    }
    case 'phone':
      return /^(?:\+48\s?)?\d{3}[\s-]?\d{3}[\s-]?\d{3}$/.test(trimmed)
    case 'email':
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)
    case 'message':
      return trimmed.length >= 10
    default:
      return true
  }
}

function getFieldError(name, value) {
  return validateField(name, value) ? '' : ERROR_MESSAGES[name]
}

function Contact({ sectionTitle, formTitle, mapEmbedUrl, mapTitle }) {
  const [formData, setFormData] = useState(INITIAL_FORM_DATA)
  const [errors, setErrors] = useState(INITIAL_ERRORS)
  const [formStatus, setFormStatus] = useState(INITIAL_STATUS)

  useEffect(() => {
    if (formStatus.type !== 'success') return undefined

    const timer = setTimeout(() => {
      setFormStatus(INITIAL_STATUS)
    }, 5000)

    return () => clearTimeout(timer)
  }, [formStatus])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))

    if (errors[name] && validateField(name, value)) {
      setErrors((prev) => ({
        ...prev,
        [name]: '',
      }))
    }
  }

  const handleBlur = (e) => {
    const { name, value } = e.target
    setErrors((prev) => ({
      ...prev,
      [name]: getFieldError(name, value),
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    const nextErrors = {
      name: getFieldError('name', formData.name),
      phone: getFieldError('phone', formData.phone),
      email: getFieldError('email', formData.email),
      message: getFieldError('message', formData.message),
    }

    setErrors(nextErrors)

    const hasErrors = Object.values(nextErrors).some(Boolean)

    if (!hasErrors) {
      setFormStatus({
        type: 'success',
        text: 'Dziękujemy! Twoja wiadomość została wysłana. Skontaktujemy się niebawem.',
      })
      setFormData(INITIAL_FORM_DATA)
    } else {
      setFormStatus({
        type: 'error',
        text: 'Uzupełnij poprawnie wszystkie pola formularza.',
      })
    }
  }

  return (
    <section className="section-padding bg-alt" id="kontakt">
      <div className="container">
        <h2 className="section-title">{sectionTitle}</h2>
        <div className="contact-grid">
          <div className="contact-form-container">
            <h3>{formTitle}</h3>
            <form id="contact-form" onSubmit={handleSubmit} noValidate>
              <div className="form-group">
                <label htmlFor="name">Imię i Nazwisko *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder="np. Jan Kowalski"
                  value={formData.name}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={errors.name ? 'invalid' : undefined}
                  required
                />
                <span className="error-msg" id="name-error">
                  {errors.name}
                </span>
              </div>

              <div className="form-group">
                <label htmlFor="phone">Numer telefonu *</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  placeholder="np. 600111222"
                  value={formData.phone}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={errors.phone ? 'invalid' : undefined}
                  required
                />
                <span className="error-msg" id="phone-error">
                  {errors.phone}
                </span>
              </div>

              <div className="form-group">
                <label htmlFor="email">Adres E-mail *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="np. jan@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={errors.email ? 'invalid' : undefined}
                  required
                />
                <span className="error-msg" id="email-error">
                  {errors.email}
                </span>
              </div>

              <div className="form-group">
                <label htmlFor="message">Wiadomość / Uwagi *</label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  placeholder="Opisz swoje zapytanie lub preferowany termin..."
                  value={formData.message}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={errors.message ? 'invalid' : undefined}
                  required
                ></textarea>
                <span className="error-msg" id="message-error">
                  {errors.message}
                </span>
              </div>

              <button type="submit" className="btn btn-primary w-100">
                Wyślij wiadomość
              </button>
              <div
                id="form-status"
                className={`form-status${formStatus.type ? ` ${formStatus.type}` : ''}`}
              >
                {formStatus.text}
              </div>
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
