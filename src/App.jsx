import React from 'react';
import { ShopProvider } from './context/ShopContext';
import Header from './components/Header';
import Hero from './components/Hero';
import Catalog from './components/Catalog';
import Footer from './components/Footer';
import ProductModal from './components/ProductModal';
import CartDrawer from './components/CartDrawer';
import CheckoutForm from './components/CheckoutForm';
import ToastList from './components/ToastList';
import './App.css';

function ShopApp() {
  return (
    <div className="app-container">
      <Header />
      
      <main className="main-content">
        <Hero />
        
        {/* Features Section */}
        <section className="features-grid glass-panel fade-in">
          <div className="feature-card">
            <div className="feature-icon-wrapper">
              <svg width="32" height="32" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 3.5 1 9.8a7 7 0 0 1-9 8.2z" />
                <path d="M9 22v-4h4" />
              </svg>
            </div>
            <h3 className="feature-title">100% Органический хлопок</h3>
            <p className="feature-desc">Гипоаллергенный, нежный и абсолютно безопасный для чувствительной кожи.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon-wrapper">
              <svg width="32" height="32" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
                <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
                <path d="M2 12h20" />
              </svg>
            </div>
            <h3 className="feature-title">Экологичное производство</h3>
            <p className="feature-desc">Минимальный углеродный след и бережное отношение к водным ресурсам.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon-wrapper">
              <svg width="32" height="32" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
              </svg>
            </div>
            <h3 className="feature-title">Премиум долговечность</h3>
            <p className="feature-desc">Длинноволокнистая структура сохраняет форму и мягкость после сотен стирок.</p>
          </div>
        </section>
        
        <Catalog />
      </main>

      <Footer />

      {/* Overlays / Modals */}
      <ProductModal />
      <CartDrawer />
      <CheckoutForm />
      <ToastList />
    </div>
  );
}

export default function App() {
  return (
    <ShopProvider>
      <ShopApp />
    </ShopProvider>
  );
}
