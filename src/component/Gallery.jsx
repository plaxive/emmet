import "../component/Styles/global.css";
import { useState } from "react";

import service1 from "../../public/images/service1.png";
import service2 from "../../public/images/service2.png";
import service3 from "../../public/images/service3.png";
import service4 from "../../public/images/service4.png";
import service5 from "../../public/images/service5.png";


const images = [
  { img: service1, mobile: "full" },
  { img: service2, mobile: "half" },
  { img: service5, mobile: "half" },
  { img: service4, mobile: "full" },
];

const lightboxImages = [service1, service2, service5, service4];

const Gallery = () => {
 
  const [activeIndex, setActiveIndex] = useState(null);

  const next = () =>
    setActiveIndex((prev) => (prev + 1) % lightboxImages.length);

  const prev = () =>
    setActiveIndex((prev) =>
      prev === 0 ? lightboxImages.length - 1 : prev - 1
    );

  const close = () => setActiveIndex(null);

  return (
    <div className="gallery-container">
      <h2>Fresh cuts Gallery</h2>

      <div className="gallery-main-container">
        {images.map((item, i) => (
          <div
            className={`gallery ${item.mobile}`}
            key={i}
            onClick={() => setActiveIndex(i)}
          >
            <img src={item.img} alt="" />
          </div>
        ))}
      </div>

      {activeIndex !== null && (
        <div className="lightbox" onClick={close}>
          <img
            src={lightboxImages[activeIndex]}
            alt=""
            onClick={(e) => e.stopPropagation()}
          />

          <button className="close" onClick={close}>×</button>
          <button className="prev" onClick={e => {e.stopPropagation(); prev()}}><i className="bi bi-arrow-left"></i></button>
          <button className="next" onClick={e => {e.stopPropagation(); next()}}><i className="bi bi-arrow-right"></i></button>
        </div>
      )}
    </div>
  );
};

export default Gallery;
