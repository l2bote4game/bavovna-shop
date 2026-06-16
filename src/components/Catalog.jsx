import React from 'react';
import { useShop } from '../context/ShopContext';
import { products } from '../data/products';
import ProductCard from './ProductCard';

export default function Catalog() {
  const {
    activeCategory,
    setActiveCategory,
    searchQuery,
    setSearchQuery,
    sortBy,
    setSortBy,
    favorites,
    toggleFavorite,
    setActiveProduct
  } = useShop();

  // Filter products
  const filteredProducts = products.filter((product) => {
    // Category filter
    const matchesCategory =
      activeCategory === 'all' ||
      (activeCategory === 'favorites' ? favorites.includes(product.id) : product.category === activeCategory);

    // Search filter
    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (product.englishName && product.englishName.toLowerCase().includes(searchQuery.toLowerCase()));

    return matchesCategory && matchesSearch;
  });

  // Sort products
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'price-asc') {
      return a.price - b.price;
    } else if (sortBy === 'price-desc') {
      return b.price - a.price;
    } else if (sortBy === 'rating') {
      return b.rating - a.rating;
    }
    return 0; // default (popular / original order)
  });

  const categories = [
    { id: 'all', name: 'Все' },
    { id: 'clothing', name: 'Одежда' },
    { id: 'home', name: 'Для дома' },
    { id: 'accessories', name: 'Аксессуары' }
  ];

  return (
    <section id="catalog" className="catalog-section">
      <h2 className="catalog-title">
        {activeCategory === 'favorites'
          ? 'Избранные товары'
          : activeCategory === 'clothing'
          ? 'Одежда из хлопка'
          : activeCategory === 'home'
          ? 'Все для дома'
          : activeCategory === 'accessories'
          ? 'Аксессуары'
          : 'Наш каталог'}
      </h2>

      <div className="catalog-controls">
        <div className="filter-tabs">
          {categories.map((cat) => (
            <button
              key={cat.id}
              className={`tab-btn ${activeCategory === cat.id ? 'active' : ''}`}
              onClick={() => {
                setActiveCategory(cat.id);
                setSearchQuery('');
              }}
            >
              {cat.name}
            </button>
          ))}
          {favorites.length > 0 && (
            <button
              className={`tab-btn ${activeCategory === 'favorites' ? 'active' : ''}`}
              onClick={() => setActiveCategory('favorites')}
            >
              Избранное ({favorites.length})
            </button>
          )}
        </div>

        <div className="search-sort-wrapper">
          <div className="search-input-wrapper">
            <svg className="search-icon" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
            <input
              type="text"
              placeholder="Поиск товаров..."
              className="search-input"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <select
            className="sort-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="popular">По популярности</option>
            <option value="price-asc">Сначала дешевле</option>
            <option value="price-desc">Сначала дороже</option>
            <option value="rating">По рейтингу</option>
          </select>
        </div>
      </div>

      {sortedProducts.length > 0 ? (
        <div className="products-grid">
          {sortedProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              isFavorite={favorites.includes(product.id)}
              onToggleFavorite={toggleFavorite}
              onProductClick={setActiveProduct}
            />
          ))}
        </div>
      ) : (
        <div className="empty-cart-view" style={{ padding: '4rem 0' }}>
          <h3>Ничего не найдено</h3>
          <p style={{ color: 'var(--text-secondary)' }}>
            {activeCategory === 'favorites'
              ? 'У вас пока нет избранных товаров. Добавьте понравившиеся товары кликом на сердечко.'
              : 'Попробуйте изменить поисковый запрос или выбрать другую категорию.'}
          </p>
          {(searchQuery || activeCategory !== 'all') && (
            <button
              className="btn-primary"
              style={{ marginTop: '1rem' }}
              onClick={() => {
                setActiveCategory('all');
                setSearchQuery('');
              }}
            >
              Сбросить фильтры
            </button>
          )}
        </div>
      )}
    </section>
  );
}
