
import React, { useEffect, useState } from "react";

const ImageSlider = () => {
  const images = [
    "best-ecommerce-website-templates.jpg",
    "electronics.jpg",
    "cloth.png",
  ];

  const [index, setIndex] = useState(0);

  // Auto-slide
  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <>
      <div className="slider">
        <div
          className="slides"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {images.map((img, i) => (
            <div className={`slide ${index === i ? "active-slide" : ""}`} key={i}>
              <img  style={{ height:"450px"}} src={img} alt={`slide ${i + 1}`} />
              <div className="overlay"></div>
            </div>
          ))}
        </div>
      </div>

      {/* Dots */}
      <div className="dots">
        {images.map((_, i) => (
          <span
            key={i}
            className={`dot ${index === i ? "active" : ""}`}
            onClick={() => setIndex(i)}
          />
        ))}
      </div>

      {/* CSS */}
      <style>
        {`
          /* Container */
          .slider {
            width: 90%;
            max-width: 900px;      /* keeps it from being too wide */
            height: 400px;         /* fixed height for good visual size */
            margin: 40px auto;
            overflow:hidden;
            border-radius: 18px;
            box-shadow: 0 15px 40px rgba(0,0,0,0.5);
          }

          /* Slides flex container */
          .slides {
            display: flex;
            transition: transform 0.6s ease-in-out;
          }

          /* Each slide */
          .slide {
            flex: 0 0 100%;
            display: flex;
            justify-content: center;
            align-items: center;
            position: relative;
            transition: transform 0.4s ease;
          }

          .active-slide {
            transform: scale(1.02);
          }

          /* Slide images */
          .slide img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            background-position:center center;
            border-radius: 18px;
          }

          /* Overlay gradient */
          .overlay {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            border-radius: 18px;
            background: linear-gradient(
              to bottom,
              rgba(30, 60, 114, 0.3),
              rgba(106, 17, 203, 0.3)
            );
          }

          /* Dots */
          .dots {
            display: flex;
            justify-content: center;
            gap: 12px;
            margin-top: 16px;
          }

          .dot {
            width: 12px;
            height: 12px;
            border-radius: 50%;
            background: rgba(255,255,255,0.5);
            cursor: pointer;
            transition: all 0.3s ease;
          }

          .dot.active {
            width: 24px;
            border-radius: 12px;
            background: linear-gradient(135deg, #1e3c72, #6a11cb);
          }

          /* Optional: hover scale */
          .slide:hover {
            transform: scale(1.03);
          }
            
            
        `}
      </style>
    </>
  );
};

export default ImageSlider;
