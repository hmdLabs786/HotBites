import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import { MessageSquare } from 'lucide-react';
import { RESTAURANT_INFO } from '../../data/menuData';

const Layout = () => {
  const location = useLocation();

  // Scroll to top on route change
  React.useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-brand-dark text-white selection:bg-brand-orange selection:text-white">
      {/* Sticky Navigation */}
      <Navbar />

      {/* Main Page Content */}
      <main className="flex-grow">
        <Outlet />
      </main>

      {/* Floating WhatsApp Quick Action Button */}
      <a
        href={`https://wa.me/${RESTAURANT_INFO.whatsappNumber}?text=${encodeURIComponent(RESTAURANT_INFO.whatsappMessage)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#25D366] text-white font-heading font-semibold text-sm shadow-xl shadow-emerald-950/60 hover:scale-105 hover:bg-[#20ba5a] transition-all duration-200 border-2 border-white/20"
        title="Chat on WhatsApp"
        aria-label="Order on WhatsApp"
      >
        <MessageSquare className="w-5 h-5 fill-white text-[#25D366]" />
        <span className="hidden sm:inline">WhatsApp Order</span>
      </a>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Layout;
