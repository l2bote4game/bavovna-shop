import React, { useEffect } from 'react';
import { useShop } from '../context/ShopContext';

export default function CartDrawer() {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    removeFromCart,
    updateQuantity,
    getCartTotal,
    getCartCount,
    setIsCheckoutOpen
  } = useShop();

  // Close drawer on Escape key press
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isCartOpen) {
        setIsCartOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isCartOpen, setIsCartOpen]);

  // Disable scroll when drawer is open
  useEffect(() => {
    if (isCartOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isCartOpen]);

  if (!isCartOpen) return null;

  const cartCount = getCartCount();
  const total = getCartTotal();

  const handleCheckoutClick = () => {
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  return (
    <>
      {/* Drawer Overlay */}
      <div className="overlay" onClick={() => setIsCartOpen(false)} style={{ zIndex: 999 }} />

      {/* Slide-out Drawer */}
      <div className="cart-drawer glass-panel" style={{ zIndex: 1000 }}>
        {/* Header */}
        <div className="cart-header">
          <div className="cart-title-row">
            <h2 className="cart-title">Корзина</h2>
            {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
          </div>
          <button
            className="icon-btn"
            onClick={() => setIsCartOpen(false)}
            title="Закрыть корзину"
            aria-label="Close cart"
          >
            <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* Body */}
        <div className="cart-body">
          {cart.length === 0 ? (
            <div className="empty-cart-view">
              <svg
                className="empty-cart-icon"
                width="64"
                height="64"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="8" cy="21" r="1" />
                <circle cx="19" cy="21" r="1" />
                <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
              </svg>
              <h3>Ваша корзина пуста</h3>
              <p>Добавьте хлопковые товары из нашего каталога, чтобы начать покупки.</p>
              <button
                className="btn-primary"
                onClick={() => {
                  setIsCartOpen(false);
                  const catalogElement = document.getElementById('catalog');
                  if (catalogElement) catalogElement.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                В каталог
              </button>
            </div>
          ) : (
            cart.map((item) => (
              <div key={item.id} className="cart-item">
                <img src={item.product.image} alt={item.product.name} className="cart-item-img" />
                
                <div className="cart-item-details">
                  <h4 className="cart-item-name">{item.product.name}</h4>
                  
                  <div className="cart-item-meta">
                    {item.color && (
                      <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                        Цвет: 
                        <span
                          style={{
                            display: 'inline-block',
                            width: '10px',
                            height: '10px',
                            borderRadius: '50%',
                            backgroundColor: item.color.hex,
                            border: '1px solid var(--border-color)'
                          }}
                        />
                        {item.color.name}
                      </span>
                    )}
                    {item.size && <span>Размер: {item.size}</span>}
                  </div>

                  <div className="cart-item-qty-row">
                    <button
                      className="qty-mini-btn"
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      aria-label="Decrease quantity"
                    >
                      —
                    </button>
                    <span className="qty-mini-val">{item.quantity}</span>
                    <button
                      className="qty-mini-btn"
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="cart-item-actions">
                  <span className="cart-item-price">
                    {(item.product.price * item.quantity).toLocaleString('ru-RU')} ₴
                  </span>
                  <button
                    className="remove-item-btn"
                    onClick={() => removeFromCart(item.id)}
                    title="Удалить"
                    aria-label="Remove item"
                  >
                    <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="3 6 5 6 21 6" />
                      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                      <line x1="10" y1="11" x2="10" y2="17" />
                      <line x1="14" y1="11" x2="14" y2="17" />
                    </svg>
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="cart-footer">
            <div className="summary-row">
              <span>Сумма заказа:</span>
              <span className="summary-total">{total.toLocaleString('ru-RU')} ₴</span>
            </div>
            <button className="btn-primary checkout-btn" onClick={handleCheckoutClick}>
              Оформить заказ
              <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </button>
          </div>
        )}
      </div>
    </>
  );
}
