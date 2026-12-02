import { useEffect, useState } from 'react'

function BackToTop() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 300)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    })
  }

  return (
    <button
      type="button"
      id="back-to-top"
      className={`back-to-top${isVisible ? ' visible' : ''}`}
      aria-label="Powrót na górę strony"
      onClick={handleScrollToTop}
    >
      <i className="fa-solid fa-chevron-up"></i>
    </button>
  )
}

export default BackToTop
