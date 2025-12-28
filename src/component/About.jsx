

import aboutImg from "../../public/images/about2.png"
import "./Styles/global.css"

const About = () => {
  return (
    <div className="about-container container">
      <div className="about">
        <div className="about-top">
         <h1>I'm <span>your</span> <br /> <span className="me-style">Barber</span></h1>
         <div className="img-cont">
           <img src={aboutImg} alt="about" />
         </div>
         
        </div>
        <div className="about-details">
            <p>I’m <span>Emmet</span> a professional barber focused on clean cuts, sharp fades, and confidence-boosting styles. Every appointment is about precision, comfort, and leaving you looking your best.</p>
            <button>Let's Talk</button>
        </div>

      </div>
    </div>
  )
}

export default About
