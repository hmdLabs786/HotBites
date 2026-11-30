import React, { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Flame, ShoppingBag, Menu as MenuIcon, X, Phone, Clock, MapPin } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { RESTAURANT_INFO } from '../../data/menuData';

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [badgeBounced, setBadgeBounced] = useState(false);
  const { getCartCount } = useCart();
  const cartCount = getCartCount();

  useEffect(() => {
    if (cartCount > 0) {
      setBadgeBounced(true);
      const timer = setTimeout(() => setBadgeBounced(false), 900);
      return () => clearTimeout(timer);
    }
  }, [cartCount]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Menu', path: '/menu' },
    { name: 'Contact', path: '/contact' },
  ];

  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 w-full transition-all duration-300">
      {/* Top Quick Info Bar */}
      <div className="bg-[#121212] border-b border-brand-border/60 text-brand-gray text-xs py-1.5 px-4 hidden md:block">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5 text-zinc-300">
              <MapPin className="w-3.5 h-3.5 text-brand-orange" />
              <span>{RESTAURANT_INFO.location}</span>
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-brand-yellow" />
              <span>Open: {RESTAURANT_INFO.hours}</span>
            </span>
          </div>

          <div className="flex items-center gap-4">
            <a
              href={`tel:${RESTAURANT_INFO.phone}`}
              className="flex items-center gap-1.5 text-brand-orange hover:text-brand-yellow font-medium transition-colors"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>Order Helpline: {RESTAURANT_INFO.phone}</span>
            </a>
            <span className="text-zinc-600">|</span>
            <span className="text-zinc-400 font-medium">PKR Delivery: Rs. 150</span>
          </div>
        </div>
      </div>

      {/* Main Glassmorphic Navigation Bar */}
      <nav className="glass-nav border-b border-white/10 shadow-lg shadow-black/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group select-none">
              <div className="w-11 h-11 rounded-xl bg-ember-gradient flex items-center justify-center shadow-ember group-hover:scale-105 transition-transform duration-200">
                <Flame className="w-7 h-7 text-white fill-white animate-pulse" />
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-1.5">
                  <span className="font-heading font-black text-2xl tracking-tight text-white group-hover:text-brand-yellow transition-colors">
                    HOT <span className="text-ember-gradient">BITES</span>
                  </span>
                </div>
                <span className="text-[11px] font-medium tracking-widest uppercase text-brand-gray -mt-1 group-hover:text-zinc-300 transition-colors">
                  Spice Up Your Bites
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <div className="hidden md:flex items-center gap-1 bg-[#161616]/70 p-1.5 rounded-full border border-white/5">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  className={({ isActive }) => `
                    px-5 py-2 rounded-full font-heading text-sm font-semibold transition-all duration-200
                    ${isActive
                      ? 'bg-ember-gradient text-white shadow-ember'
                      : 'text-zinc-300 hover:text-white hover:bg-white/5'
                    }
                  `}
                >
                  {link.name}
                </NavLink>
              ))}
            </div>

            {/* Right Action Icons & Mobile Toggle */}
            <div className="flex items-center gap-3">
              {/* WhatsApp Quick Order (Desktop) */}
              <a
                href={`https://wa.me/${RESTAURANT_INFO.whatsappNumber}?text=${encodeURIComponent(RESTAURANT_INFO.whatsappMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden lg:flex items-center gap-2 text-xs font-semibold px-3.5 py-2 rounded-xl bg-emerald-950/40 text-emerald-300 border border-emerald-500/30 hover:border-emerald-500/60 hover:bg-emerald-900/40 transition-all duration-200"
              >
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                <span>WhatsApp Order</span>
              </a>

              {/* Cart Button */}
              <Link
                to="/cart"
                className="relative p-2.5 rounded-xl bg-brand-surface hover:bg-brand-surfaceHover border border-white/10 hover:border-brand-orange/40 text-white transition-all duration-200 group"
                aria-label="View Cart"
              >
                <ShoppingBag className="w-5 h-5 text-zinc-300 group-hover:text-brand-orange transition-colors" />
                {cartCount > 0 && (
                  <span
                    className={`absolute -top-1.5 -right-1.5 bg-ember-gradient text-white text-[11px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-brand-dark shadow-ember transition-all duration-300 ${
                      badgeBounced ? 'scale-125 animate-bounce ring-4 ring-brand-orange/40' : 'scale-100'
                    }`}
                  >
                    {cartCount > 99 ? '99+' : cartCount}
                  </span>
                )}
              </Link>

              {/* Mobile Menu Button */}
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden p-2.5 rounded-xl bg-brand-surface text-zinc-300 hover:text-white border border-white/10 focus:outline-none"
                aria-label="Toggle Navigation Menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-brand-dark/95 border-b border-brand-border px-4 pt-3 pb-6 space-y-3 backdrop-blur-xl animate-fadeIn">
            <div className="flex flex-col space-y-1">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  onClick={closeMenu}
                  className={({ isActive }) => `
                    px-4 py-3 rounded-xl font-heading text-base font-semibold flex items-center justify-between
                    ${isActive
                      ? 'bg-ember-gradient text-white'
                      : 'text-zinc-300 hover:text-white hover:bg-white/5'
                    }
                  `}
                >
                  <span>{link.name}</span>
                </NavLink>
              ))}
            </div>

            {/* Mobile Contact & Info Summary */}
            <div className="pt-4 border-t border-white/10 space-y-2 text-xs text-brand-gray">
              <div className="flex items-center gap-2 text-zinc-300">
                <MapPin className="w-4 h-4 text-brand-orange shrink-0" />
                <span>Nazimabad No. 5, Karachi</span>
              </div>
              <div className="flex items-center gap-2 text-zinc-300">
                <Phone className="w-4 h-4 text-brand-yellow shrink-0" />
                <a href={`tel:${RESTAURANT_INFO.phone}`} className="hover:text-brand-orange">
                  {RESTAURANT_INFO.phone}
                </a>
              </div>
              <div className="flex items-center gap-2 text-zinc-400">
                <Clock className="w-4 h-4 text-brand-gray shrink-0" />
                <span>{RESTAURANT_INFO.hours}</span>
              </div>

              <div className="pt-2">
                <a
                  href={`https://wa.me/${RESTAURANT_INFO.whatsappNumber}?text=${encodeURIComponent(RESTAURANT_INFO.whatsappMessage)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold"
                >
                  Order on WhatsApp
                </a>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navbar;
