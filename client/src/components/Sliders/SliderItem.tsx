import React from "react";
import "./Slider.css";

const SliderItem = ({ imageSrc }) => {
  return (
    <>
      <div className="slider-image">
        <img src={imageSrc} className="img-fluid" alt="Slider Image" />
      </div>
      <div className="container">
        <p className="slider-title">SUMMER 2022</p>
        <h2 className="slider-heading">Save up to 70%</h2>
        <a href="https://zx-commerce.onrender.com/shop" className="btn btn-lg btn-primary">
          Explore Now
        </a>
      </div>
    </>
  );
};

export default SliderItem;