import Slider from 'react-slick'
import MovieItem from '../MovieItem'
import './index.css'

const MoviesSlider = props => {
  const {moviesList} = props

  // Custom Next Button
  const NextArrow = propsArrow => {
    const {onClick} = propsArrow
    return (
      <button
        type="button"
        className="arrow-button next-arrow"
        onClick={onClick}
        aria-label="Next"
      >
        Next
      </button>
    )
  }

  // Custom Previous Button
  const PrevArrow = propsArrow => {
    const {onClick} = propsArrow
    return (
      <button
        type="button"
        className="arrow-button prev-arrow"
        onClick={onClick}
        aria-label="Previous"
      >
        Previous
      </button>
    )
  }

  const settings = {
    dots: false,
    infinite: true, // ✅ Allow both directions to always move
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
    responsive: [
      {
        breakpoint: 768,
        settings: {slidesToShow: 2, slidesToScroll: 1},
      },
      {
        breakpoint: 480,
        settings: {slidesToShow: 1, slidesToScroll: 1},
      },
    ],
  }

  return (
    <div className="slider-container">
      <Slider {...settings}>
        {moviesList.map(eachMovie => (
          <MovieItem key={eachMovie.id} movieDetails={eachMovie} />
        ))}
      </Slider>
    </div>
  )
}

export default MoviesSlider
