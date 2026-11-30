import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import Menu from './pages/Menu';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Contact from './pages/Contact';
import Button from './components/ui/Button';

// 404 Fallback Page
const NotFound = () => (
  <div className="max-w-xl mx-auto px-4 py-24 text-center space-y-6">
    <div className="font-heading font-black text-6xl text-brand-orange">404</div>
    <h1 className="font-heading font-bold text-2xl text-white">Dish Not Found!</h1>
    <p className="text-zinc-400 text-sm">
      The page you're searching for seems to have wandered off our Karachi menu.
    </p>
    <div className="pt-2 flex justify-center gap-4">
      <Button to="/" variant="primary">Back to Home</Button>
      <Button to="/menu" variant="secondary">Browse Full Menu</Button>
    </div>
  </div>
);

function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="menu" element={<Menu />} />
            <Route path="product/:id" element={<ProductDetail />} />
            <Route path="cart" element={<Cart />} />
            <Route path="checkout" element={<Checkout />} />
            <Route path="contact" element={<Contact />} />
            <Route path="404" element={<NotFound />} />
            <Route path="*" element={<Navigate to="/404" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </CartProvider>
  );
}

export default App;
