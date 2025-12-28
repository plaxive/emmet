

import React, { useState } from 'react'
import "./Styles/global.css"

const Pricing = () => {

  const prices = [
    {
      price: 35,
      title: "Basic",
      point1: "Haircut",
      point2: "snacks",
      point3: "No refund",
      point4: "comfy shop"
    },
    {
      price: 50,
      title: "Premium",
      point1: "Haircut",
      point2: "Free snacks",
      point3: "No refund",
      point4: "comfy shop",
      class: "premium"
    },
    {
      price: 100,
      title: "VIP",
      point1: "Haircut",
      point2: "Free snacks",
      point3: "Refund",
      point4: "comfy shop",
      class: "vip"
    }
  ]

  const [card, activeCard] = useState(0)

  
  return (
    <div className='pricing-container'>
      <h2>pricing</h2>
      <div className="pricing">
      {prices.map((item, i) => (
        
           <div className={`price ${item.class}`} key={i}>
            <div className="title">
               <h3>{item.title}</h3>
               <h2>${item.price}</h2>
            </div>
          <div className="line"></div>
          <div className="points">
            <p><i class="bi bi-check-circle-fill"></i>{item.point1}</p>
            <p><i class="bi bi-check-circle-fill"></i>{item.point2}</p>
            <p><i class="bi bi-x-lg"></i>{item.point3}</p>
            <p><i class="bi bi-check-circle-fill"></i>{item.point4}</p>
          </div>
        </div>
        
       
      ))}
      </div>
    </div>
  )
}

export default Pricing
