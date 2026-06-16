import React from 'react';
import { useShop } from '../context/ShopContext';

export default function Footer() {
  const { setActiveCategory, showToast } = useShop();

  const handleFooterNav = (categoryId) => {
    setActiveCategory(categoryId);
    const catalogElement = document.getElementById('catalog');
    if (catalogElement) {
      catalogElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    showToast('Спасибо за подписку на новости!', 'success');
    e.target.reset();
  };

  return (
    <footer id="footer" className="footer">
      <div className="footer-grid">
        {/* Col 1 */}
        <div className="footer-col">
          <div className="footer-logo logo" style={{ color: 'var(--text-primary)', WebkitTextFillColor: 'initial', background: 'none' }}>
            BAVOVNA
          </div>
          <p className="footer-desc">
            Исключительное качество органического хлопка для вашего уюта и комфорта. Бережное отношение к природе на каждом этапе производства.
          </p>
        </div>

        {/* Col 2 */}
        <div className="footer-col">
          <h4>Магазин</h4>
          <ul className="footer-links">
            <li>
              <a href="#catalog" onClick={(e) => { e.preventDefault(); handleFooterNav('clothing'); }}>
                Одежда
              </a>
            </li>
            <li>
              <a href="#catalog" onClick={(e) => { e.preventDefault(); handleFooterNav('home'); }}>
                Товары для дома
              </a>
            </li>
            <li>
              <a href="#catalog" onClick={(e) => { e.preventDefault(); handleFooterNav('accessories'); }}>
                Аксессуары
              </a>
            </li>
            <li>
              <a href="#catalog" onClick={(e) => { e.preventDefault(); handleFooterNav('all'); }}>
                Весь каталог
              </a>
            </li>
          </ul>
        </div>

        {/* Col 3 */}
        <div className="footer-col">
          <h4>О компании</h4>
          <ul className="footer-links">
            <li><a href="#footer" onClick={(e) => e.preventDefault()}>О нас</a></li>
            <li><a href="#footer" onClick={(e) => e.preventDefault()}>Материалы</a></li>
            <li><a href="#footer" onClick={(e) => e.preventDefault()}>Уход за вещами</a></li>
            <li><a href="#footer" onClick={(e) => e.preventDefault()}>Контакты</a></li>
          </ul>
        </div>

        {/* Col 4 */}
        <div className="footer-col">
          <h4>Подписка на новости</h4>
          <p className="footer-desc">
            Получайте информацию о новых коллекциях и специальных предложениях.
          </p>
          <form className="newsletter-form" onSubmit={handleNewsletterSubmit}>
            <input
              type="email"
              placeholder="Ваш email"
              className="newsletter-input"
              required
            />
            <button type="submit" className="newsletter-submit">
              Ок
            </button>
          </form>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Bavovna Shop. Все права защищены.</span>
        <div style={{ display: 'flex', gap: '1.5rem' }}>
          <a href="#footer" onClick={(e) => e.preventDefault()}>Политика конфиденциальности</a>
          <a href="#footer" onClick={(e) => e.preventDefault()}>Публичная оферта</a>
        </div>
      </div>
    </footer>
  );
}
