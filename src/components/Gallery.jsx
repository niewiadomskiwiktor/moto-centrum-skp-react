import { useEffect, useState } from 'react'

function Gallery({ slides }) {
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    if (slides.length <= 1) return undefined

    const timer = setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % slides.length)
    }, 5000)

    return () => clearTimeout(timer)
  }, [currentIndex, slides.length])

  const handlePrev = () => {
    if (slides.length === 0) return
    setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length)
  }

  const handleNext = () => {
    if (slides.length === 0) return
    setCurrentIndex((prev) => (prev + 1) % slides.length)
  }

  const handleGoToSlide = (index) => {
    setCurrentIndex(index)
  }

  return (
    <section className="section-padding bg-alt" style={{ paddingTop: 0 }}>
      <div className="container">
        <div className="image-slider">
          <div
            className="slider-track"
            id="slider-track"
            style={{ transform: `translateX(-${currentIndex * 100}%)` }}
          >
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
            onClick={handlePrev}
          >
            <i className="fa-solid fa-chevron-left"></i>
          </button>
          <button
            type="button"
            className="slider-btn next"
            id="slider-next"
            aria-label="Następne zdjęcie"
            onClick={handleNext}
          >
            <i className="fa-solid fa-chevron-right"></i>
          </button>
          <div className="slider-indicators" id="slider-indicators">
            {slides.map((slide, index) => (
              <button
                key={slide.id}
                type="button"
                className={`slider-indicator${index === currentIndex ? ' active' : ''}`}
                aria-label={`Przejdź do zdjęcia ${index + 1}`}
                onClick={() => handleGoToSlide(index)}
              ></button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Gallery
