import React, { useState, useEffect } from "react";
import "./Slider.css";

const Slider = ({ children }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const slides = React.Children.toArray(children); 


  useEffect(() => {
    const interval = setInterval(() => {
      handleNext();
    }, 5000);
    return () => clearInterval(interval);
  }, [currentIndex]);

  const handleNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % slides.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + slides.length) % slides.length);
  };

  return (
    <div className="slider">
      <button className="slider-btn prev" onClick={handlePrev}>
        &#10094;
      </button>

      <div className="slider-content">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`slide ${index === currentIndex ? "active" : ""}`}
          >
            {slide}
          </div>
        ))}
      </div>

      <button className="slider-btn next" onClick={handleNext}>
        &#10095;
      </button>
    </div>
  );
};

export default Slider;
