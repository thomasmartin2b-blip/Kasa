import Banner from '../components/Banner'
import Card from '../components/Card'
import logements from '../data/logements.json'
import '../styles/Home.scss'

function Home() {
  return (
    <div>
      <Banner text={<>Chez vous,<br className="mobile-break"/> partout et ailleurs</>} opacity={0.6} />
      <div className="cards-container">
        {logements.map((logement) => (
          <Card
            key={logement.id}
            id={logement.id}
            title={logement.title}
            cover={logement.cover}
          />
        ))}
      </div>
    </div>
  )
}

export default Home