import React, { createContext, useContext, useState, useEffect } from 'react';
import { products } from '../data/products';

const ShopContext = createContext();

export const useShop = () => {
  const context = useContext(ShopContext);
  if (!context) {
    throw new Error('useShop must be used within a ShopProvider');
  }
  return context;
};

export const ShopProvider = ({ children }) => {
  // Theme state
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'light';
  });

  // Favorites state
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem('favorites');
    return saved ? JSON.parse(saved) : [];
  });

  // Cart state
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem('cart');
    return saved ? JSON.parse(saved) : [];
  });

  // Navigation & Filter & Sorting state
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('popular');

  // UI state
  const [activeProduct, setActiveProduct] = useState(null); // for detail modal
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(null); // stores order details

  // Toast state
  const [toasts, setToasts] = useState([]);

  // Effect: Sync theme
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  // Effect: Sync favorites
  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites));
  }, [favorites]);

  // Effect: Sync cart
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  // Toast notifications trigger
  const showToast = (message, type = 'success') => {
    const id = Date.now() + Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3000);
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Theme toggle
  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  // Favorites toggle
  const toggleFavorite = (productId) => {
    const product = products.find((p) => p.id === productId);
    if (!product) return;

    setFavorites((prev) => {
      const isAlreadyFav = prev.includes(productId);
      if (isAlreadyFav) {
        showToast(`"${product.name}" удален из избранного`, 'info');
        return prev.filter((id) => id !== productId);
      } else {
        showToast(`"${product.name}" добавлен в избранное`, 'success');
        return [...prev, productId];
      }
    });
  };

  // Add to cart
  const addToCart = (product, color, size, quantity) => {
    if (!color || !size) {
      showToast('Пожалуйста, выберите цвет и размер', 'error');
      return false;
    }
    const cartItemId = `${product.id}-${color.name}-${size}`;
    setCart((prevCart) => {
      const existingItemIndex = prevCart.findIndex((item) => item.id === cartItemId);
      if (existingItemIndex > -1) {
        const updatedCart = [...prevCart];
        updatedCart[existingItemIndex].quantity += quantity;
        return updatedCart;
      } else {
        return [
          ...prevCart,
          {
            id: cartItemId,
            product,
            color,
            size,
            quantity
          }
        ];
      }
    });
    showToast(`Товар "${product.name}" добавлен в корзину`, 'success');
    return true;
  };

  // Remove from cart
  const removeFromCart = (cartItemId) => {
    const item = cart.find((i) => i.id === cartItemId);
    setCart((prevCart) => prevCart.filter((i) => i.id !== cartItemId));
    if (item) {
      showToast(`"${item.product.name}" удален из корзины`, 'info');
    }
  };

  // Update quantity in cart
  const updateQuantity = (cartItemId, newQty) => {
    if (newQty <= 0) {
      removeFromCart(cartItemId);
      return;
    }
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === cartItemId ? { ...item, quantity: newQty } : item
      )
    );
  };

  // Helper getters
  const getCartTotal = () => {
    return cart.reduce((total, item) => total + item.product.price * item.quantity, 0);
  };

  const getCartCount = () => {
    return cart.reduce((count, item) => count + item.quantity, 0);
  };

  // Place order
  const placeOrder = (formData) => {
    const orderNumber = 'BS-' + Math.floor(100000 + Math.random() * 900000);
    const newOrder = {
      orderNumber,
      formData,
      items: [...cart],
      total: getCartTotal(),
      date: new Date().toLocaleString()
    };
    setOrderSuccess(newOrder);
    setCart([]);
    setIsCheckoutOpen(false);
    showToast('Заказ успешно оформлен!', 'success');
    return orderNumber;
  };

  const resetOrder = () => {
    setOrderSuccess(null);
  };

  return (
    <ShopContext.Provider
      value={{
        theme,
        toggleTheme,
        favorites,
        toggleFavorite,
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        getCartTotal,
        getCartCount,
        activeCategory,
        setActiveCategory,
        searchQuery,
        setSearchQuery,
        sortBy,
        setSortBy,
        activeProduct,
        setActiveProduct,
        isCartOpen,
        setIsCartOpen,
        isCheckoutOpen,
        setIsCheckoutOpen,
        orderSuccess,
        placeOrder,
        resetOrder,
        toasts,
        showToast,
        removeToast
      }}
    >
      {children}
    </ShopContext.Provider>
  );
};
