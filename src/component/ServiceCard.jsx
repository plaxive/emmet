

import { Link } from "react-router-dom"
import service1 from "../../public/images/service1.png"
import service2 from "../../public/images/service2.png"
import service3 from "../../public/images/service3.png"
import service4 from "../../public/images/service4.png"
import service5 from "../../public/images/service5.png"

const ServiceCard = () => {
  

  const services = [
    {
      id: 1,
      img: service1,
      title: "kid Haircut",
      details: "Neat, comfortable haircut for kids",
      price: "100"
    },
    {
      id: 2,
      img: service2,
      title: "Beard trim & shape-up",
      details: "Precision beard sculpting with razor",
      price: "70"
    },
    {
      id: 3,
      img: service3,
      title: "Haircut + Beard",
      details: "Full grooming package",
      price: "500"
    },
    {
      id: 4,
      img: service4,
      title: "Dread & lock",
      details: "long-lasting dread & lock",
      price: "600"
    },
    {
      id: 5,
      img: service5,
      title: "Classic Haircut",
      details: "Beard Trim & Shape-Up",
      price: "150"
    }
  ]
  return (
    <div className="service-container">
      <h2>Our Service
        <div className="line"></div>
      </h2>

     {services.map((item) => (
       <div className="service" key={item.id}>
        <div className="img">
           <img src={item.img} alt={item.title} />
        </div>
          <h3>{item.title}</h3>
          <p className="details">{item.details}</p>
          <div className="price-tag">
             <p className="price">${item.price}</p>
            <Link to="/booking">
             <button>Book</button>
             </Link>
          </div>
          
       </div>
     ))}
    </div>
  )
}

export default ServiceCard
