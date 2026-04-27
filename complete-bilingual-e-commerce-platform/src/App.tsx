import { useState, useEffect } from 'react';
import { Toaster } from 'react-hot-toast';
import { useStore, Product } from './store/useStore';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';

import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductDetail from './pages/ProductDetail';
import Checkout from './pages/Checkout';
import Wishlist from './pages/Wishlist';
import About from './pages/About';
import Contact from './pages/Contact';
import AdminPanel from './pages/AdminPanel';
import AdminLogin from './pages/AdminLogin';

export default function App() {
  const { isDarkMode, language } = useStore();
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);

  // Apply dark mode class to body
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      document.body.style.backgroundColor = '#030712';
    } else {
      document.documentElement.classList.remove('dark');
      document.body.style.backgroundColor = '#f9fafb';
    }
  }, [isDarkMode]);

  // Apply RTL direction to html
  useEffect(() => {
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
  }, [language]);

  const noNavFooter = currentPage === 'admin';

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${isDarkMode ? 'bg-gray-950 text-white' : 'bg-gray-50 text-gray-900'}`}
      style={{ fontFamily: language === 'ar' ? 'Cairo, sans-serif' : 'Inter, sans-serif' }}
    >
      <Toaster
        position={language === 'ar' ? 'top-left' : 'top-right'}
        toastOptions={{
          duration: 3000,
          style: {
            borderRadius: '12px',
            fontSize: '14px',
            fontFamily: language === 'ar' ? 'Cairo, sans-serif' : 'Inter, sans-serif',
          },
        }}
      />

      {!noNavFooter && (
        <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      )}

      <CartDrawer setCurrentPage={setCurrentPage} />

      <main>
        {currentPage === 'home' && (
          <Home setCurrentPage={setCurrentPage} setSelectedProduct={setSelectedProduct} />
        )}
        {currentPage === 'shop' && (
          <Shop setCurrentPage={setCurrentPage} setSelectedProduct={setSelectedProduct} />
        )}
        {currentPage === 'product' && selectedProduct && (
          <ProductDetail
            product={selectedProduct}
            setCurrentPage={setCurrentPage}
            setSelectedProduct={setSelectedProduct}
          />
        )}
        {currentPage === 'checkout' && (
          <Checkout setCurrentPage={setCurrentPage} />
        )}
        {currentPage === 'wishlist' && (
          <Wishlist setCurrentPage={setCurrentPage} setSelectedProduct={setSelectedProduct} />
        )}
        {currentPage === 'about' && (
          <About setCurrentPage={setCurrentPage} />
        )}
        {currentPage === 'contact' && (
          <Contact />
        )}
        {currentPage === 'admin' && (
          <AdminPanel setCurrentPage={setCurrentPage} />
        )}
        {currentPage === 'adminLogin' && (
          <AdminLogin setCurrentPage={setCurrentPage} />
        )}
      </main>

      {!noNavFooter && (
        <Footer setCurrentPage={setCurrentPage} />
      )}
    </div>
  );
}
