const Location = () => {
  return (
    <div className="location-container container">
        <h3>Contact us</h3>
        <div className="location">
            <div className="left">
               <h2>Get in <span> Touch </span>with us</h2>
         <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d507364.66129262245!2d2.9542810963861!3d6.548629989648557!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x103b8b2ae68280c1%3A0xdc9e87a367c3d9cb!2sLagos!5e0!3m2!1sen!2sng!4v1766222756082!5m2!1sen!2sng" width="100%" height="450" style={{border: 0}} allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade">
      </iframe>
            </div>
            <div className="right">
                <div className="name">
                   <label htmlFor="Name">Full Name</label>
                <input type="text" placeholder="Enter your name" />
                </div>
                <div className="mail">
                    <label htmlFor="mail">Email</label>
                    <input type="text" placeholder="Enter you email"/>
                </div>
                <div className="textarea">
                   {/* <label htmlFor="message">Message</label>*/}
                    <textarea name="message" id="mesage" placeholder="Enter a message..." cols="30" rows="15"></textarea>
                </div>
                <div className="btn"><button>send message</button></div>
                
            </div>
            
        </div>
      
    </div>
  );
};

export default Location;
