// src/components/ImageSlider.js
import React from "react";
import Slider from "react-slick";

const ImageSlider = () => {
  const images = [
    { src: "/images/memory1.jpg", caption: "My First Painting" },
    { src: "/images/memory2.jpg", caption: "Evening Walk" },
    { src: "/images/memory3.jpg", caption: "Breakfast Time" },
  ];

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true,
    autoplay: true,
    autoplaySpeed: 3000,
  };

  return (
    <div className="slider-container" style={{ width: "90%", margin: "auto", paddingTop: "20px" }}>
      <Slider {...settings}>
        {images.map((img, index) => (
          <div key={index}>
            <img
              src={img.src}
              alt={`slide-${index}`}
              style={{ width: "100%", height: "400px", objectFit: "cover", borderRadius: "12px" }}
            />
            <p style={{ textAlign: "center", marginTop: "10px" }}>{img.caption}</p>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default ImageSlider;
