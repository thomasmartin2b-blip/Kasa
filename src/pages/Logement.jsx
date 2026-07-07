import { useParams, Navigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import logements from '../data/logements.json'
import Slideshow from '../components/Slideshow'
import Collapse from '../components/Collapse'
import '../styles/Logement.scss'

function Logement() {
  const { id } = useParams()
  const logement = logements.find((logementItem) => logementItem.id === id)
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768)
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  if (!logement) {
    return <Navigate to="/404" />
  }

  return (
    <div className="logement">
      <Slideshow pictures={logement.pictures} />
      
      <div className="logement__info">
        <div className="logement__info-left">
          <h1>{logement.title}</h1>
          <p>{logement.location}</p>
          <div className="logement__tags">
            {logement.tags.map((tag, index) => (
              <span key={index}>{isMobile ? tag.split(' ')[0] : tag}</span>
            ))}
          </div>
        </div>

        <div className="logement__info-right">
          <div className="logement__host">
            <p>{logement.host.name}</p>
            <img src={logement.host.picture} alt={logement.host.name} />
          </div>
          <div className="logement__rating">
            {[1, 2, 3, 4, 5].map((star) => (
              <span key={star} className={star <= logement.rating ? 'star--active' : 'star'}>
                <i className="fa-solid fa-star"></i>
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="logement__collapses">
        <Collapse title="Description" content={logement.description} />
        <Collapse title="Équipements" content={logement.equipments} />
      </div>
    </div>
  )
}

export default Logement