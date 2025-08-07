import React, { useEffect, useState } from 'react';
import './Home.css';

function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const images = [
    '/images/childhood.jpg',
    '/images/schoolDays.jpg',
    '/images/collegeLife.jpg'
  ];

  const changeSlide = (direction) => {
    setCurrentSlide((prevSlide) => {
      const newIndex = (prevSlide + direction + images.length) % images.length;
      return newIndex;
    });
  };

  useEffect(() => {
    setCurrentSlide(0);
  }, []);

  return (
    <div className="slider-container">
      <h1>Welcome to My Life</h1>
      <p>Everyday moments, art, food & more</p>

      <div className="slider">
        <button className="prev" onClick={() => changeSlide(-1)}>&#10094;</button>
        <div className="slides">
          {images.map((img, index) => (
            <img
              key={index}
              src={img}
              alt={`Slide ${index}`}
              className={index === currentSlide ? 'active' : ''}
            />
          ))}
        </div>
        <button className="next" onClick={() => changeSlide(1)}>&#10095;</button>
      </div>
    </div>
  );
}

export default Home;
