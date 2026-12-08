import React, { useState, useEffect, useCallback } from 'react';
import slide1 from './assets/slide1.svg';
import slide2 from './assets/slide2.svg';
import slide3 from './assets/slide3.svg';
import slide4 from './assets/slide4.svg';
import slide5 from './assets/slide5.svg';

const SLIDES = [
  { src: slide1, title: 'Horizon Study', subtitle: 'Minimalist landscape composition' },
  { src: slide2, title: 'Balance & Form', subtitle: 'Geometric proportion in neutral tones' },
  { src: slide3, title: 'Alpine Silhouette', subtitle: 'Clean triangular contrast' },
  { src: slide4, title: 'Overlapping Spheres', subtitle: 'Subtle tonal progression' },
  { src: slide5, title: 'Vertical Rhythm', subtitle: 'Structured pill forms' },
];

function Carousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const nextImage = useCallback(() => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % SLIDES.length);
  }, []);

  const prevImage = useCallback(() => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + SLIDES.length) % SLIDES.length);
  }, []);

  useEffect(() => {
    if (!isAutoPlaying) return undefined;
    const intervalId = setInterval(() => {
      nextImage();
    }, 3000);
    return () => clearInterval(intervalId);
  }, [isAutoPlaying, nextImage]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'ArrowRight') nextImage();
      else if (e.key === 'ArrowLeft') prevImage();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [nextImage, prevImage]);

  const activeSlide = SLIDES[currentIndex];

  return (
    <section className="carousel-card" aria-label="Image Carousel">
      <div className="carousel-viewport">
        <img
          src={activeSlide.src}
          alt={activeSlide.title}
          className="carousel-image"
        />
        <button
          type="button"
          className="nav-btn nav-prev"
          onClick={prevImage}
          aria-label="Previous image"
        >
          ‹
        </button>
        <button
          type="button"
          className="nav-btn nav-next"
          onClick={nextImage}
          aria-label="Next image"
        >
          ›
        </button>
      </div>

      <div className="carousel-meta">
        <div>
          <h2 className="slide-title">{activeSlide.title}</h2>
          <p className="slide-subtitle">{activeSlide.subtitle}</p>
        </div>
        <span className="slide-counter">
          {currentIndex + 1} / {SLIDES.length}
        </span>
      </div>

      <div className="carousel-controls">
        <div className="dots" role="tablist" aria-label="Select slide">
          {SLIDES.map((slide, index) => (
            <button
              key={slide.title}
              type="button"
              role="tab"
              aria-selected={index === currentIndex}
              aria-label={`Go to slide ${index + 1}`}
              className={`dot ${index === currentIndex ? 'dot-active' : ''}`}
              onClick={() => setCurrentIndex(index)}
            />
          ))}
        </div>

        <button
          type="button"
          className="toggle-btn"
          onClick={() => setIsAutoPlaying((prev) => !prev)}
        >
          {isAutoPlaying ? 'Pause' : 'Play'}
        </button>
      </div>
    </section>
  );
}

export default Carousel;
