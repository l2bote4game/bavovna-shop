import React from 'react';
import heroBanner from '../assets/hero_banner.jpg';

export default function Hero() {
  const handleExploreClick = () => {
    const catalogElement = document.getElementById('catalog');
    if (catalogElement) {
      catalogElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="hero-section fade-in">
      <div className="hero-content">
        <span className="hero-subtitle">Чистая гармония природы</span>
        <h1 className="hero-title">Прикоснитесь к истинной мягкости</h1>
        <p className="hero-description">
          Коллекция одежды и аксессуаров из 100% органического хлопка премиального качества. Создано для тех, кто ценит комфорт, эстетику и экологичность.
        </p>
        <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
          <button className="btn-primary" onClick={handleExploreClick}>
            В каталог
          </button>
          <button
            className="btn-secondary"
            onClick={() => {
              const aboutElement = document.getElementById('footer');
              if (aboutElement) aboutElement.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            О нас
          </button>
        </div>
      </div>
      <div className="hero-image-container">
        <img
          src={heroBanner}
          alt="Органический хлопок в интерьере"
          className="hero-img"
          loading="eager"
        />
      </div>
    </section>
  );
}
