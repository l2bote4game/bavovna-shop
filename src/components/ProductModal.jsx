import React, { useState, useEffect } from 'react';
import { useShop } from '../context/ShopContext';

export default function ProductModal() {
  const { activeProduct, setActiveProduct, addToCart, favorites, toggleFavorite } = useShop();

  const [selectedColor, setSelectedColor] = useState(null);
  const [selectedSize, setSelectedSize] = useState(null);
  const [quantity, setQuantity] = useState(1);

  // Set default selections when product changes
  useEffect(() => {
    if (activeProduct) {
      if (activeProduct.colors && activeProduct.colors.length > 0) {
        setSelectedColor(activeProduct.colors[0]);
      } else {
        setSelectedColor(null);
      }
      if (activeProduct.sizes && activeProduct.sizes.length > 0) {
        setSelectedSize(activeProduct.sizes[0]);
      } else {
        setSelectedSize(null);
      }
      setQuantity(1);
      
      // Disable body scroll when modal is open
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [activeProduct]);

  // Handle Escape key to close modal
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setActiveProduct(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [setActiveProduct]);

  if (!activeProduct) return null;

  const product = activeProduct;
  const isFav = favorites.includes(product.id);

  const categoryNames = {
    clothing: 'Одежда',
    home: 'Для дома',
    accessories: 'Аксессуары'
  };

  const handleAddToCart = () => {
    const success = addToCart(product, selectedColor, selectedSize, quantity);
    if (success) {
      setActiveProduct(null); // Close modal on success
    }
  };

  return (
    <>
      {/* Backdrop overlay */}
      <div className="overlay" onClick={() => setActiveProduct(null)} />

      {/* Modal Dialog */}
      <div className="modal-container glass-panel">
        <button
          className="close-modal-btn"
          onClick={() => setActiveProduct(null)}
          aria-label="Close modal"
        >
          <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        <div className="modal-content-grid">
          {/* Gallery Column */}
          <div className="modal-gallery">
            <img src={product.image} alt={product.name} className="modal-gallery-img" />
          </div>

          {/* Details Column */}
          <div className="modal-details">
            <div className="modal-header-info">
              <span className="product-cat">{categoryNames[product.category] || product.category}</span>
              <h2 className="modal-title">{product.name}</h2>
              {product.englishName && (
                <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '-0.5rem' }}>
                  {product.englishName}
                </span>
              )}
              <div className="modal-price">{product.price.toLocaleString('ru-RU')} ₴</div>
            </div>

            {/* Rating */}
            <div className="product-rating" style={{ fontSize: '1rem', marginTop: '-0.5rem' }}>
              <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
              </svg>
              <span style={{ fontWeight: '600' }}>{product.rating.toFixed(1)}</span>
              <span className="rating-count">({product.reviewsCount} отзывов)</span>
            </div>

            <p className="modal-desc">{product.description}</p>

            {/* Colors Selector */}
            {product.colors && product.colors.length > 0 && (
              <div className="options-group">
                <span className="options-title">Цвет: {selectedColor?.name}</span>
                <div className="colors-list">
                  {product.colors.map((color) => (
                    <button
                      key={color.name}
                      className={`color-option ${selectedColor?.name === color.name ? 'selected' : ''}`}
                      style={{ backgroundColor: color.hex }}
                      onClick={() => setSelectedColor(color)}
                      title={color.name}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Sizes Selector */}
            {product.sizes && product.sizes.length > 0 && (
              <div className="options-group">
                <span className="options-title">Размер: {selectedSize}</span>
                <div className="sizes-list">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      className={`size-option ${selectedSize === size ? 'selected' : ''}`}
                      onClick={() => setSelectedSize(size)}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Purchase & Favorites Controls */}
            <div className="modal-purchase">
              {/* Qty controller */}
              <div className="qty-selector">
                <button
                  type="button"
                  className="qty-btn"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  aria-label="Decrease quantity"
                >
                  —
                </button>
                <div className="qty-val">{quantity}</div>
                <button
                  type="button"
                  className="qty-btn"
                  onClick={() => setQuantity(quantity + 1)}
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>

              {/* Add to Cart */}
              <button className="btn-primary" onClick={handleAddToCart}>
                В корзину
              </button>

              {/* Add to Wishlist */}
              <button
                className={`favorite-btn ${isFav ? 'active' : ''}`}
                style={{ position: 'relative', top: 'auto', right: 'auto', width: '48px', height: '48px' }}
                onClick={() => toggleFavorite(product.id)}
                title={isFav ? 'Удалить из избранного' : 'В избранное'}
                aria-label="Toggle favorite"
              >
                <svg
                  width="22"
                  height="22"
                  fill={isFav ? 'currentColor' : 'none'}
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                </svg>
              </button>
            </div>

            {/* Detail Bullets */}
            {product.details && product.details.length > 0 && (
              <ul className="modal-bullets">
                {product.details.map((detail, idx) => (
                  <li key={idx}>{detail}</li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
