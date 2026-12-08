# Ex05 Image Carousel
## Date: 08-04-2026
## Name : KUKKADAPU CHARAN TEJ
## Reg No : 212224040167

## AIM
To create an Image Carousel in React using hooks (`useState`, `useEffect`, and `useCallback`) with navigation controls, indicator dots, and automatic slide rotation.

## ALGORITHM
### STEP 1 Initial Setup:
Input: A list of images (`SLIDES`) to display in the carousel.

Output: A component displaying the images with previous/next navigation controls, indicator dots, and an auto-play toggle.

### Step 2 State Management:
Use a state variable (`currentIndex`) via `useState(0)` to track the index of the current image displayed, and `isAutoPlaying` to toggle automatic rotation.

The carousel starts with the first image, so initialize `currentIndex` to `0`.

### Step 3 Navigation Controls:
Next Image: When the "Next" button is clicked, increment `currentIndex`.

If `currentIndex` is at the end of the image list (last image), loop back to the first image using modulo:
`currentIndex = (currentIndex + 1) % images.length;`

Previous Image: When the "Previous" button is clicked, decrement `currentIndex`.

If `currentIndex` is at the beginning (first image), loop back to the last image:
`currentIndex = (currentIndex - 1 + images.length) % images.length;`

### Step 4 Displaying the Image:
The `currentIndex` determines which slide object is displayed.

Using `SLIDES[currentIndex]`, render the active image, its title, subtitle, and slide position counter.

### Step 5 Auto-Rotation:
Set an interval inside `useEffect` to automatically advance the slide every 3 seconds (`3000` ms) when `isAutoPlaying` is enabled.

Use `setInterval` to call `nextImage()` at regular intervals.

Clean up the interval when the component unmounts or dependencies change using `clearInterval` to prevent memory leaks.

## PROGRAM

### `index.html`
```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Ex05 - Image Carousel</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/index.js"></script>
  </body>
</html>
```

### `src/index.js`
```javascript
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
```

### `src/App.js`
```javascript
import React from 'react';
import Carousel from './Carousel';
import './Carousel.css';

function App() {
  return (
    <div className="app-shell">
      <header className="app-header">
        <span className="app-tag">EX.05</span>
        <h1>Image Carousel</h1>
      </header>

      <main className="app-main">
        <Carousel />
      </main>

      <footer className="app-footer">
        <span>KUKKADAPU CHARAN TEJ</span>
        <span className="footer-sep">|</span>
        <span>212224040167</span>
      </footer>
    </div>
  );
}

export default App;
```

### `src/Carousel.js`
```javascript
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
```

### `src/Carousel.css`
```css
:root {
  --bg: #f7f7f5;
  --surface: #ffffff;
  --surface-muted: #f1f1ed;
  --border: #e4e4de;
  --text: #18181b;
  --text-muted: #71717a;
  --accent: #18181b;
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  background-color: var(--bg);
  color: var(--text);
  line-height: 1.5;
  -webkit-font-smoothing: antialiased;
}

.app-shell {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  padding: 32px 16px 24px;
}

.app-header {
  text-align: center;
}

.app-tag {
  display: inline-block;
  font-size: 0.72rem;
  font-weight: 600;
  letter-spacing: 0.12em;
  color: var(--text-muted);
  border: 1px solid var(--border);
  background: var(--surface);
  padding: 2px 10px;
  border-radius: 999px;
  margin-bottom: 8px;
}

.app-header h1 {
  font-size: 1.35rem;
  font-weight: 600;
  letter-spacing: -0.02em;
}

.app-main {
  width: 100%;
  display: flex;
  justify-content: center;
  margin: 24px 0;
}

.carousel-card {
  width: 100%;
  max-width: 640px;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 20px;
  padding: 20px;
  box-shadow: 0 8px 24px rgba(24, 24, 27, 0.04);
}

.carousel-viewport {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 9;
  border-radius: 14px;
  overflow: hidden;
  border: 1px solid var(--border);
  background: var(--bg);
}

.carousel-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.nav-btn {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 38px;
  height: 38px;
  border-radius: 999px;
  border: 1px solid var(--border);
  background: rgba(255, 255, 255, 0.9);
  color: var(--text);
  font-size: 1.35rem;
  line-height: 1;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background-color 0.15s ease, transform 0.1s ease;
}

.nav-btn:hover {
  background: var(--surface);
}

.nav-prev {
  left: 12px;
}

.nav-next {
  right: 12px;
}

.carousel-meta {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  margin-top: 16px;
}

.slide-title {
  font-size: 1.05rem;
  font-weight: 600;
  letter-spacing: -0.01em;
}

.slide-subtitle {
  font-size: 0.86rem;
  color: var(--text-muted);
}

.slide-counter {
  font-size: 0.82rem;
  font-weight: 500;
  font-variant-numeric: tabular-nums;
  color: var(--text-muted);
  background: var(--surface-muted);
  padding: 4px 10px;
  border-radius: 999px;
  white-space: nowrap;
}

.carousel-controls {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 16px;
  padding-top: 14px;
  border-top: 1px solid var(--border);
}

.dots {
  display: flex;
  align-items: center;
  gap: 8px;
}

.dot {
  width: 8px;
  height: 8px;
  border-radius: 999px;
  border: none;
  background: #d4d4ce;
  cursor: pointer;
  transition: width 0.2s ease, background-color 0.2s ease;
}

.dot-active {
  width: 22px;
  background: var(--accent);
}

.toggle-btn {
  appearance: none;
  border: 1px solid var(--border);
  background: var(--surface-muted);
  color: var(--text);
  font-family: inherit;
  font-size: 0.82rem;
  font-weight: 500;
  padding: 6px 14px;
  border-radius: 999px;
  cursor: pointer;
  transition: background-color 0.15s ease;
}

.toggle-btn:hover {
  background: #e7e7e1;
}

.app-footer {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 0.8rem;
  color: var(--text-muted);
  letter-spacing: 0.03em;
  padding-top: 8px;
}

.footer-sep {
  color: var(--border);
}

@media (max-width: 520px) {
  .carousel-card {
    padding: 14px;
  }

  .nav-btn {
    width: 32px;
    height: 32px;
    font-size: 1.15rem;
  }
}
```

## OUTPUT
The Image Carousel displays five minimalist slides with smooth wrap-around Previous/Next buttons, clickable pagination dots, a slide counter, Play/Pause auto-rotation every 3 seconds, keyboard arrow support, and a footer displaying `KUKKADAPU CHARAN TEJ | 212224040167`.

## RESULT
The program for creating an Image Carousel using React hooks is executed successfully.
