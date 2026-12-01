function Pricing({ title, description, pdfUrl, buttonLabel }) {
  return (
    <section className="section-padding" id="cennik">
      <div className="container">
        <h2 className="section-title">{title}</h2>
        <div className="price-box">
          <p>{description}</p>
          <div className="price-actions">
            <a
              href={pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              <i className="fa-solid fa-file-pdf"></i> {buttonLabel}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Pricing
