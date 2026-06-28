import Banner from '../components/Banner'
import Collapse from '../components/Collapse'
import bannerImage from '../assets/Image2.jpg'
import '../styles/APropos.scss'

const collapses = [
  { id: 1, title: 'Fiabilité', content: 'Les annonces postées sur Kasa garantissent une fiabilité totale.' },
  { id: 2, title: 'Respect', content: 'Nous veillons à ce que les logements correspondent aux photos.' },
  { id: 3, title: 'Service', content: 'La qualité du service est au coeur de nos préoccupations.' },
  { id: 4, title: 'Sécurité', content: 'La sécurité est une priorité, aussi bien pour nos hôtes que pour les voyageurs.' },
]

function APropos() {
  return (
    <div>
      <Banner image={bannerImage} opacity={0.3}/>
      <div className="collapses-container">
        {collapses.map((collapse) => (
          <Collapse
            key={collapse.id}
            title={collapse.title}
            content={collapse.content}
          />
        ))}
      </div>
    </div>
  )
}

export default APropos