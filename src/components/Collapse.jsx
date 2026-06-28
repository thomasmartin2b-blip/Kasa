import { useState } from 'react'
import '../styles/Collapse.scss'

function Collapse({ title, content }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="collapse">
      <div className="collapse__header" onClick={() => setIsOpen(!isOpen)}>
        <h2>{title}</h2>
        <span className={isOpen ? 'arrow arrow--open' : 'arrow'}>
            <i className="fa-solid fa-chevron-up"></i>
        </span>
      </div>
      {isOpen && (
        <div className="collapse__content">
          {Array.isArray(content) ? (
            content.map((item, index) => <p key={index}>{item}</p>)
          ) : (
            <p>{content}</p>
          )}
      </div>
      )}
    </div>
  )
}

export default Collapse