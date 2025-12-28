
import "../Styles/global.css"
import About from "../About"
import Footer from "../Footer"
import Gallery from "../Gallery"
import Hero from "../Hero"
import Locatoin from "../Locatoin"
import Navbar from "../Navbar"
import Pricing from "../Pricing"
import Review from "../Review"
import ServiceCard from "../ServiceCard"
import ResPage from "./ResPage"



const Home = () => {
  return (
    <div >
      <ResPage/>
    <div className="Home-wrapper">

      <Navbar/>
      <Hero/>
      <ServiceCard/>
      <Gallery/>
      <Pricing/>
      <Review/>
      <About/>
      <Locatoin/>
      <Footer/>
        </div>
    </div>
  )
}

export default Home
