import '../styles/Banner.scss'

function Banner({ text, image, opacity = 0.6 }) {  
  return (
    <div 
      className="banner"
      style={image ? { backgroundImage: `url(${image})` } : {}}
    >
      <div className="banner__overlay" style={{ backgroundColor: `rgba(0,0,0,${opacity})` }}></div>
      {text && <p>{text}</p>}  
    </div>
  )
}

export default Banner