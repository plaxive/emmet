import "./Styles/global.css"
import { Link } from "react-router-dom";
import Header1 from "../../public/images/Header1.png"
import Header2 from "../../public/images/Header2.png"
import Header3 from "../../public/images/Header3.png"
import { useEffect, useState } from "react"

const Hero = () => {

  const headerSlider = [
    {
      id: 1,
      text1: "Look sharp",
      text2: "look Fresh",
      para: "Experience a modern barbershop where precision cuts",
      img: Header1
    },
    {
      id: 2,
      text1: "Best cut",
      text2: "Best look",
      para: "Experience a modern barbershop where precision cuts",
      img: Header2
    },
    {
      id: 3,
      text1: "We cut",
      text2: "you enjoy",
      para: "Experience a modern barbershop where precision cuts",
      img: Header3
    }
  ]

  const [slide, setSlide] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setSlide(prev => (prev + 1) % headerSlider.length)
    }, 4500)

    return () => clearInterval(timer)  // prevent memory leak
  }, [])

  return (
    <div className="header-container">
      <header>
        {headerSlider.map((item, i) => (
          <div
            className={`header ${i === slide ? "active" : ""}`}
            key={item.id}
          >
            <div className="img">
              <img src={item.img} alt="" />
            </div>
            <div className="text">
              <h1>
                <span>{item.text1}</span> <br /> <span>{item.text2}</span>
              </h1>
              <p>{item.para}</p>
              <Link to="/booking">
              <button>
                 BOOK NOW
              </button>
              
              </Link>
            </div>
           
          </div>
        ))}
      </header>

      <div className="dots">
        {headerSlider.map((_, i) => (
          <div
            className={`dot ${i === slide ? "active-dot" : ""}`}
            key={i}
            onClick={() => setSlide(i)}
          ></div>
        ))}
      </div>
    </div>
  )
}

export default Hero
