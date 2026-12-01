function Hero({ title, subtitle, description, primaryCta, secondaryCta }) {
  return (
    <section className="hero" id="home">
      <div className="hero-overlay"></div>
      <div className="container">
        <div className="hero-content">
          <h1>{title}</h1>
          <p className="subtitle">{subtitle}</p>
          <p className="desc">{description}</p>
          <div className="hero-buttons">
            <a href={primaryCta.href} className="btn btn-primary">
              {primaryCta.label}
            </a>
            <a href={secondaryCta.href} className="btn btn-outline-white">
              {secondaryCta.label}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
