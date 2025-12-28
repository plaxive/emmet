import { Swiper, SwiperSlide } from "swiper/react"
import { Pagination, Autoplay } from "swiper/modules"

import "swiper/css"
import "swiper/css/pagination"
import "./Styles/global.css"

const Review = () => {
  const reviews = [
    {
      name: "Samuel K",
      details: "I've been coming here for months and the quality never drops. Always satisfied."
    },
    {
      name: "Ibrahim S",
      details: "Best barber around. Sharp fades, clean environment, and great customer service."
    },
    {
      name: "Musa T",
      details: "Very professional service and the shop is always neat. Highly recommended."
    },
    {
      name: "Kelvin O",
      details: "Booking was easy and stress-free. I was in and out with a fresh look."
    },
    {
      name: "Daniel A",
      details: "Always a clean cut every single time. The attention to detail is top-notch."
    },
  ]

  return (
    <div className="testimonial-container container">
      <h2>Happy Clients</h2>

      <Swiper
        className="review-box mySwiper"
        modules={[Pagination, Autoplay]}
        pagination={{ clickable: true }}
        autoplay={{ delay: 4500 }}
        loop={true}
        slidesPerView={1}
      >
        {reviews.map((item, i) => (
          <SwiperSlide key={i}>
            <div className="review">
      
              <p>{item.details}</p>
              <h3>{item.name} <div className="icon">
                <i className="bi bi-star-fill"></i>
                 <i className="bi bi-star-fill"></i>
                  <i className="bi bi-star-fill"></i>
                   <i className="bi bi-star-fill"></i>
                    <i className="bi bi-star-fill"></i>
              </div></h3>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  )
}

export default Review
