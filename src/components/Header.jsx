import React from 'react';
import { useShop } from '../context/ShopContext';

export default function Header() {
  const {
    getCartCount,
    favorites,
    setIsCartOpen,
    theme,
    toggleTheme,
    activeCategory,
    setActiveCategory
  } = useShop();

  const categories = [
    { id: 'all', name: 'Все товары' },
    { id: 'clothing', name: 'Одежда' },
    { id: 'home', name: 'Дом' },
    { id: 'accessories', name: 'Аксессуары' }
  ];

  const handleNavClick = (categoryId) => {
    setActiveCategory(categoryId);
    const catalogElement = document.getElementById('catalog');
    if (catalogElement) {
      catalogElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const cartCount = getCartCount();
  const favoritesCount = favorites.length;

  return (
    <header className="header glass-panel">
      <a href="/" className="logo" onClick={(e) => { e.preventDefault(); handleNavClick('all'); }}>
        BAVOVNA
      </a>

      <nav>
        <ul className="nav-links">
          {categories.map((cat) => (
            <li
              key={cat.id}
              className={`nav-item ${activeCategory === cat.id ? 'active' : ''}`}
              onClick={() => handleNavClick(cat.id)}
            >
              {cat.name}
            </li>
          ))}
        </ul>
      </nav>

      <div className="nav-actions">
        {/* Theme Toggle Button */}
        <button
          className="icon-btn"
          onClick={toggleTheme}
          title={theme === 'dark' ? 'Включить светлую тему' : 'Включить темную тему'}
          aria-label="Toggle theme"
        >
          {theme === 'dark' ? (
            // Sun Icon
            <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
            </svg>
          ) : (
            // Moon Icon
            <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
            </svg>
          )}
        </button>

        {/* Wishlist Button */}
        <button
          className={`icon-btn ${activeCategory === 'favorites' ? 'active' : ''}`}
          onClick={() => handleNavClick('favorites')}
          title="Избранное"
          aria-label="View favorites"
        >
          <svg width="20" height="20" fill={activeCategory === 'favorites' ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
          </svg>
          {favoritesCount > 0 && <span className="icon-badge">{favoritesCount}</span>}
        </button>

        {/* Cart Button */}
        <button
          className="icon-btn"
          onClick={() => setIsCartOpen(true)}
          title="Корзина"
          aria-label="View shopping cart"
        >
          <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="8" cy="21" r="1" />
            <circle cx="19" cy="21" r="1" />
            <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
          </svg>
          {cartCount > 0 && <span className="icon-badge">{cartCount}</span>}
        </button>
      </div>
    </header>
  );
}
