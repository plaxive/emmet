
import "./Styles/global.css"
import logo from "../../public/images/logo.png"
import profile from "../../public/images/profile.png"
import { useState } from "react"

const Navbar = () => {
  
  const [open, setOpen] = useState(false)
  return (
    <div className="nav-bar container">
      <nav>
        <div className="logo">
          <img src={logo} alt="" />
          <h3>Emmet</h3>
        </div>
        <div className="nav-list-container">
          <div onClick={() => setOpen(!open)} className="nav-icon">
            <i class="bi bi-list"></i>
          </div>
          <div className={`nav-list ${open ? "show animate__animated animate__slideInRight" : "animate__animated animate__slideOutRight"}`}>
           <div onClick={() => setOpen(!open)} className="close-icon">
             <i class="bi bi-x"></i>
           </div>
            
            <ul>
              <div className="user-profile">
                <div className="user">
                <img src={profile} alt="" className="profile" />
                <p>Profile</p>
                </div>
                <div className="line"></div>
              </div>
              <li><a href=""><i class="bi bi-house"></i>Home</a></li>
              <li><a href=""><i className="bi bi-clock-history"></i>History</a></li>
              <li><a href=""><i className="bi bi-credit-card"></i>payments</a></li>
              <li><a href=""><i className="bi bi-door-open"></i>Sign out</a></li>
              
            </ul>
          </div>

        </div>
      </nav>
    </div>
  )
}

export default Navbar
