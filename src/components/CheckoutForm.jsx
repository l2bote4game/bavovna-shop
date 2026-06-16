import React, { useState, useEffect } from 'react';
import { useShop } from '../context/ShopContext';

export default function CheckoutForm() {
  const {
    isCheckoutOpen,
    setIsCheckoutOpen,
    placeOrder,
    getCartTotal,
    orderSuccess,
    resetOrder
  } = useShop();

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    delivery: 'nova-poshta',
    address: ''
  });

  const [errors, setErrors] = useState({});

  // Reset form and errors when checkout opens
  useEffect(() => {
    if (isCheckoutOpen) {
      setFormData({
        name: '',
        phone: '',
        email: '',
        delivery: 'nova-poshta',
        address: ''
      });
      setErrors({});
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isCheckoutOpen]);

  // Handle Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isCheckoutOpen) {
        setIsCheckoutOpen(false);
        resetOrder();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isCheckoutOpen, setIsCheckoutOpen, resetOrder]);

  if (!isCheckoutOpen) return null;

  const total = getCartTotal();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear field error on edit
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Введите ваше имя';
    if (!formData.phone.trim()) {
      newErrors.phone = 'Введите номер телефона';
    } else if (!/^\+?[\d\s-]{9,15}$/.test(formData.phone)) {
      newErrors.phone = 'Некорректный номер телефона';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Введите email';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Некорректный email';
    }
    if (formData.delivery !== 'self-pickup' && !formData.address.trim()) {
      newErrors.address = 'Укажите адрес доставки';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      placeOrder(formData);
    }
  };

  const handleClose = () => {
    setIsCheckoutOpen(false);
    resetOrder();
  };

  return (
    <>
      {/* Backdrop */}
      <div className="overlay" onClick={handleClose} style={{ zIndex: 1001 }} />

      {/* Checkout Dialog */}
      <div className="checkout-modal glass-panel" style={{ zIndex: 1002 }}>
        {orderSuccess ? (
          /* Success Screen */
          <div className="success-screen">
            <div className="success-icon-wrapper">
              <svg width="40" height="40" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </div>
            <h2 className="success-title">Спасибо за заказ!</h2>
            <p className="success-text">
              Ваш заказ успешно оформлен. Наш консультант свяжется с вами для подтверждения.
            </p>
            <div className="order-number">Номер заказа: {orderSuccess.orderNumber}</div>
            <button className="btn-primary" onClick={handleClose} style={{ marginTop: '1rem' }}>
              Продолжить покупки
            </button>
          </div>
        ) : (
          /* Form Screen */
          <>
            <button className="close-modal-btn" onClick={handleClose} aria-label="Close checkout">
              <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>

            <h2 className="checkout-title">Оформление заказа</h2>

            <form className="checkout-form" onSubmit={handleSubmit}>
              {/* Name field */}
              <div className="form-group">
                <label className="form-label" htmlFor="name">ФИО</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  className="form-input"
                  placeholder="Иван Иванов"
                  value={formData.name}
                  onChange={handleInputChange}
                />
                {errors.name && <span style={{ color: 'var(--error)', fontSize: '0.8rem' }}>{errors.name}</span>}
              </div>

              {/* Phone and Email row */}
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label" htmlFor="phone">Телефон</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    className="form-input"
                    placeholder="+380991234567"
                    value={formData.phone}
                    onChange={handleInputChange}
                  />
                  {errors.phone && <span style={{ color: 'var(--error)', fontSize: '0.8rem' }}>{errors.phone}</span>}
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="email">Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    className="form-input"
                    placeholder="example@mail.com"
                    value={formData.email}
                    onChange={handleInputChange}
                  />
                  {errors.email && <span style={{ color: 'var(--error)', fontSize: '0.8rem' }}>{errors.email}</span>}
                </div>
              </div>

              {/* Delivery method */}
              <div className="form-group">
                <label className="form-label" htmlFor="delivery">Способ доставки</label>
                <select
                  id="delivery"
                  name="delivery"
                  className="form-input"
                  value={formData.delivery}
                  onChange={handleInputChange}
                  style={{ appearance: 'none', cursor: 'pointer' }}
                >
                  <option value="nova-poshta">Новая Почта (Отделение / Почтомат)</option>
                  <option value="ukrposhta">Укрпочта (Отделение)</option>
                  <option value="self-pickup">Самовывоз из шоурума</option>
                </select>
              </div>

              {/* Address field (conditionally active) */}
              {formData.delivery !== 'self-pickup' && (
                <div className="form-group">
                  <label className="form-label" htmlFor="address">Адрес доставки / Отделение</label>
                  <input
                    type="text"
                    id="address"
                    name="address"
                    className="form-input"
                    placeholder="Киев, отделение №25"
                    value={formData.address}
                    onChange={handleInputChange}
                  />
                  {errors.address && <span style={{ color: 'var(--error)', fontSize: '0.8rem' }}>{errors.address}</span>}
                </div>
              )}

              {/* Summary */}
              <div className="checkout-summary-box">
                <span>Итого к оплате:</span>
                <span>{total.toLocaleString('ru-RU')} ₴</span>
              </div>

              {/* Submit */}
              <button type="submit" className="btn-primary checkout-submit-btn">
                Подтвердить заказ
              </button>
            </form>
          </>
        )}
      </div>
    </>
  );
}
