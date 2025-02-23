import React, { useState } from "react";
import SliderItem from "./SliderItem";
import "./Slider.css";

const Sliders = () => {
  const [counter, setCounter] = useState(0);

  // Array of image sources
  const images = [
    "../../../public/img/slider/koton_1.webp",
    "../../../public/img/slider/koton_2.webp",
    "../../../public/img/slider/koton_3.webp",
  ];

  // Button functions
  const decrease = () => setCounter((prev) => (prev > 0 ? prev - 1 : images.length - 1));
  const increase = () => setCounter((prev) => (prev < images.length - 1 ? prev + 1 : 0));

  return (
    <section className="slider">
      <div className="slider-elements">
        {/* Dynamically render the SliderItem */}
        {images.map((image, index) => (
          <div
            key={index}
            className={`slider-item ${counter === index ? "active" : ""}`}
          >
            <SliderItem imageSrc={image} />
          </div>
        ))}

        <div className="slider-buttons">
          <button onClick={decrease}>
            <i className="bi bi-chevron-left"></i>
          </button>
          <button onClick={increase}>
            <i className="bi bi-chevron-right"></i>
          </button>
        </div>

        <div className="slider-dots">
          {/* Dynamically generate dots */}
          {images.map((_, index) => (
            <button
              key={index}
              className={`slider-dot ${counter === index ? "active" : ""}`}
              onClick={() => setCounter(index)}
            >
              <span></span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Sliders;