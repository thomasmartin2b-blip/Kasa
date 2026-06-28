import '../styles/Card.scss'
import { Link } from 'react-router-dom'

function Card({ id, title, cover }) {
  return (
    <Link to={`/logement/${id}`}>
      <div className="card">
        <img src={cover} alt={title} />
        <p>{title}</p>
      </div>
    </Link>
  )
}

export default Card