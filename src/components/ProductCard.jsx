import React from 'react';

export default function ProductCard({ product, isFavorite, onToggleFavorite, onProductClick }) {
  const { name, category, price, image, rating, reviewsCount } = product;

  // Translate category for the user
  const categoryNames = {
    clothing: 'Одежда',
    home: 'Для дома',
    accessories: 'Аксессуары'
  };

  const handleFavoriteClick = (e) => {
    e.stopPropagation();
    onToggleFavorite(product.id);
  };

  return (
    <div className="product-card fade-in" onClick={() => onProductClick(product)}>
      <div className="product-img-wrapper">
        <button
          className={`favorite-btn ${isFavorite ? 'active' : ''}`}
          onClick={handleFavoriteClick}
          title={isFavorite ? 'Удалить из избранного' : 'Добавить в избранное'}
          aria-label="Add to favorites"
        >
          <svg
            width="18"
            height="18"
            fill={isFavorite ? 'currentColor' : 'none'}
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
          </svg>
        </button>

        <img src={image} alt={name} className="product-img" loading="lazy" />

        <div className="quick-view-overlay">
          <button className="quick-view-btn" onClick={() => onProductClick(product)}>
            Подробнее
          </button>
        </div>
      </div>

      <div className="product-info">
        <span className="product-cat">{categoryNames[category] || category}</span>
        
        <div className="product-name-row">
          <h3 className="product-name">{name}</h3>
        </div>

        <div className="product-rating">
          <svg width="14" height="14" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
          </svg>
          <span>{rating.toFixed(1)}</span>
          <span className="rating-count">({reviewsCount})</span>
        </div>

        <div className="product-price">
          {price.toLocaleString('ru-RU')} ₴
        </div>
      </div>
    </div>
  );
}
