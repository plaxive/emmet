
import { BrowserRouter, Routes, Route } from "react-router-dom"
import Home from "./component/Pages/Home"
import Booking from "./component/Booking"



const App = () => {
  return (
    <BrowserRouter>
     <div className="body-container">
     
     <Routes>
      <Route path="/" element={<Home/>} />
      <Route path="/booking" element={<Booking/>} />
     </Routes>
    </div>
    </BrowserRouter>
  )
}

export default App
