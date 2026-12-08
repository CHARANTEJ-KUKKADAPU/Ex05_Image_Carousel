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
