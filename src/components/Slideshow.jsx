import { useState } from 'react'
import '../styles/Slideshow.scss'

function Slideshow({ pictures }) {
  const [currentIndex, setCurrentIndex] = useState(0)

  const prevSlide = () => {
    setCurrentIndex(currentIndex === 0 ? pictures.length - 1 : currentIndex - 1)
  }

  const nextSlide = () => {
    setCurrentIndex(currentIndex === pictures.length - 1 ? 0 : currentIndex + 1)
  }

  return (
    <div className="slideshow">
      <img src={pictures[currentIndex]} alt={`slide ${currentIndex + 1}`} />
      
      {pictures.length > 1 && (
        <>
            <button className="slideshow__prev" onClick={prevSlide}>
                <i className="fa-solid fa-chevron-left" style={{ color: 'white' }}></i>
            </button>
            <button className="slideshow__next" onClick={nextSlide}>
                <i className="fa-solid fa-chevron-right" style={{ color: 'white' }}></i>
            </button>
            <span className="slideshow__counter">
                {currentIndex + 1}/{pictures.length}
            </span>
        </>
      )}
    </div>
  )
}

export default Slideshow