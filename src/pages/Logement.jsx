import Slideshow from '../components/Slideshow'

function Logement() {
  const testPictures = [
    'https://s3-eu-west-1.amazonaws.com/course.oc-static.com/projects/front-end-kasa-project/accommodation-1-1.jpg',
    'https://s3-eu-west-1.amazonaws.com/course.oc-static.com/projects/front-end-kasa-project/accommodation-1-2.jpg',
    'https://s3-eu-west-1.amazonaws.com/course.oc-static.com/projects/front-end-kasa-project/accommodation-1-3.jpg',
  ]

  return (
    <div>
      <Slideshow pictures={testPictures} />
    </div>
  )
}

export default Logement