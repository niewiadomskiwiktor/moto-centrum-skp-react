function Gallery({ slides }) {
  return (
    <section className="section-padding bg-alt" style={{ paddingTop: 0 }}>
      <div className="container">
        <div className="image-slider">
          <div className="slider-track" id="slider-track">
            {slides.map((slide) => (
              <div className="slider-slide" key={slide.id}>
                <img src={slide.src} alt={slide.alt} loading="lazy" />
              </div>
            ))}
          </div>
          <button
            type="button"
            className="slider-btn prev"
            id="slider-prev"
            aria-label="Poprzednie zdjęcie"
          >
            <i className="fa-solid fa-chevron-left"></i>
          </button>
          <button
            type="button"
            className="slider-btn next"
            id="slider-next"
            aria-label="Następne zdjęcie"
          >
            <i className="fa-solid fa-chevron-right"></i>
          </button>
          <div className="slider-indicators" id="slider-indicators">
            {slides.map((slide, index) => (
              <button
                key={slide.id}
                type="button"
                className={`slider-indicator${index === 0 ? ' active' : ''}`}
                aria-label={`Przejdź do zdjęcia ${index + 1}`}
              ></button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Gallery
