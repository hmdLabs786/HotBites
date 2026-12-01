import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import {
  ShoppingBag,
  Menu as MenuIcon,
  X,
  Search,
  MessageSquare,
  MapPin,
  Clock,
  Phone,
  Flame,
  Sparkles,
  Home as HomeIcon,
  UtensilsCrossed,
} from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { RESTAURANT_INFO } from '../../data/menuData';
import BrandLogo from '../ui/BrandLogo';

const Navbar = () => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [orderMode, setOrderMode] = useState(() => {
    try {
      return sessionStorage.getItem('hb_order_mode') || 'delivery';
    } catch {
      return 'delivery';
    }
  });
  const [searchQuery, setSearchQuery] = useState('');
  const [badgeBounced, setBadgeBounced] = useState(false);

  const { getCartCount } = useCart();
  const cartCount = getCartCount();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (cartCount > 0) {
      setBadgeBounced(true);
      const timer = setTimeout(() => setBadgeBounced(false), 900);
      return () => clearTimeout(timer);
    }
  }, [cartCount]);

  const handleOrderMode = (mode) => {
    setOrderMode(mode);
    try {
      sessionStorage.setItem('hb_order_mode', mode);
    } catch {}
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const q = searchQuery.trim();
    if (q) {
      navigate(`/menu?q=${encodeURIComponent(q)}`);
    } else {
      navigate('/menu');
    }
    setDrawerOpen(false);
  };

  const closeDrawer = () => setDrawerOpen(false);

  return (
    <>
      <header className="sticky top-0 z-50 w-full bg-[#0A0A0A]/95 backdrop-blur-xl border-b border-white/10 shadow-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20 gap-3">
            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className="p-2.5 rounded-xl bg-[#161616] hover:bg-[#222222] text-white border border-white/10 hover:border-brand-orange/60 transition-colors cursor-pointer"
                aria-label="Open menu drawer"
              >
                <MenuIcon className="w-5 h-5" />
              </button>

              <Link to="/" className="flex items-center select-none">
                <BrandLogo size="sm" showTagline={false} />
              </Link>
            </div>

            <div className="hidden lg:flex items-center bg-[#161616] p-1 rounded-full border border-white/10 shrink-0">
              <button
                type="button"
                onClick={() => handleOrderMode('delivery')}
                className={`px-3.5 py-1.5 rounded-full text-xs font-heading font-bold tracking-wider uppercase transition-all cursor-pointer ${
                  orderMode === 'delivery'
                    ? 'bg-brand-orange text-white shadow-ember'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                🛵 Delivery
              </button>
              <button
                type="button"
                onClick={() => handleOrderMode('pickup')}
                className={`px-3.5 py-1.5 rounded-full text-xs font-heading font-bold tracking-wider uppercase transition-all cursor-pointer ${
                  orderMode === 'pickup'
                    ? 'bg-brand-orange text-white shadow-ember'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                🏪 Pickup
              </button>
            </div>

            <form
              onSubmit={handleSearchSubmit}
              className="hidden md:flex flex-1 max-w-sm relative"
            >
              <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search burgers, BBQ, karahi, biryani..."
                className="w-full pl-10 pr-4 py-2 rounded-full bg-[#161616] text-white placeholder-zinc-500 text-xs border border-white/10 focus:outline-none focus:border-brand-orange transition-colors"
              />
            </form>

            <div className="flex items-center gap-2.5 shrink-0">
              <a
                href={`https://wa.me/${RESTAURANT_INFO.whatsappNumber}?text=${encodeURIComponent(
                  RESTAURANT_INFO.whatsappMessage
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#25D366]/15 hover:bg-[#25D366]/25 text-[#25D366] text-xs font-heading font-bold border border-[#25D366]/35 transition-colors"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>WhatsApp</span>
              </a>

              <Link
                to="/cart"
                className="relative flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#161616] hover:bg-[#222222] text-white border border-white/15 hover:border-brand-orange transition-all"
                aria-label="View Cart"
              >
                <ShoppingBag className="w-5 h-5 text-brand-orange" />
                <span className="font-display text-sm tracking-wide hidden sm:inline">
                  BUCKET
                </span>
                {cartCount > 0 && (
                  <span
                    className={`bg-ember-gradient text-black text-[11px] font-black min-w-[20px] h-5 px-1.5 rounded-full flex items-center justify-center shadow-ember transition-transform duration-300 ${
                      badgeBounced ? 'scale-125' : 'scale-100'
                    }`}
                  >
                    {cartCount}
                  </span>
                )}
              </Link>
            </div>
          </div>
        </div>
      </header>

      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-black/80 backdrop-blur-sm"
            onClick={closeDrawer}
          />
          <aside className="relative w-80 max-w-[85vw] bg-[#0E0E0E] border-r border-white/10 h-full flex flex-col justify-between p-6 z-10 overflow-y-auto">
            <div className="space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <BrandLogo size="sm" />
                <button
                  type="button"
                  onClick={closeDrawer}
                  className="p-2 rounded-xl bg-[#181818] text-zinc-400 hover:text-white border border-white/10"
                  aria-label="Close drawer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex items-center bg-[#161616] p-1 rounded-full border border-white/10">
                <button
                  type="button"
                  onClick={() => handleOrderMode('delivery')}
                  className={`flex-1 py-2 rounded-full text-xs font-heading font-bold uppercase transition-all ${
                    orderMode === 'delivery'
                      ? 'bg-brand-orange text-white shadow-ember'
                      : 'text-zinc-400'
                  }`}
                >
                  🛵 Delivery
                </button>
                <button
                  type="button"
                  onClick={() => handleOrderMode('pickup')}
                  className={`flex-1 py-2 rounded-full text-xs font-heading font-bold uppercase transition-all ${
                    orderMode === 'pickup'
                      ? 'bg-brand-orange text-white shadow-ember'
                      : 'text-zinc-400'
                  }`}
                >
                  🏪 Pickup
                </button>
              </div>

              <form onSubmit={handleSearchSubmit} className="relative">
                <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search menu..."
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#161616] text-white placeholder-zinc-500 text-xs border border-white/10 focus:outline-none focus:border-brand-orange"
                />
              </form>

              <nav className="space-y-1.5">
                <Link
                  to="/"
                  onClick={closeDrawer}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl font-display text-lg tracking-wide uppercase transition-colors ${
                    location.pathname === '/'
                      ? 'bg-brand-orange text-white'
                      : 'text-zinc-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <HomeIcon className="w-5 h-5" />
                  <span>Home</span>
                </Link>

                <Link
                  to="/menu"
                  onClick={closeDrawer}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl font-display text-lg tracking-wide uppercase transition-colors ${
                    location.pathname === '/menu'
                      ? 'bg-brand-orange text-white'
                      : 'text-zinc-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <UtensilsCrossed className="w-5 h-5" />
                  <span>Full Menu</span>
                </Link>

                <Link
                  to="/menu?category=deals"
                  onClick={closeDrawer}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl font-display text-lg tracking-wide uppercase text-brand-yellow hover:bg-white/5 transition-colors"
                >
                  <Sparkles className="w-5 h-5" />
                  <span>Hot Deals</span>
                </Link>

                <Link
                  to="/contact"
                  onClick={closeDrawer}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl font-display text-lg tracking-wide uppercase transition-colors ${
                    location.pathname === '/contact'
                      ? 'bg-brand-orange text-white'
                      : 'text-zinc-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <MapPin className="w-5 h-5" />
                  <span>Branch & Contact</span>
                </Link>
              </nav>
            </div>

            <div className="pt-6 border-t border-white/10 space-y-3 text-xs text-zinc-400">
              <div className="flex items-center gap-2 text-zinc-300">
                <MapPin className="w-4 h-4 text-brand-orange shrink-0" />
                <span>{RESTAURANT_INFO.location}</span>
              </div>
              <div className="flex items-center gap-2 text-zinc-300">
                <Clock className="w-4 h-4 text-brand-yellow shrink-0" />
                <span>{RESTAURANT_INFO.hours}</span>
              </div>
              <div className="flex items-center gap-2 text-zinc-300">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                <a href={`tel:${RESTAURANT_INFO.phone}`} className="hover:text-brand-orange">
                  {RESTAURANT_INFO.phoneDisplay}
                </a>
              </div>

              <a
                href={`https://wa.me/${RESTAURANT_INFO.whatsappNumber}?text=${encodeURIComponent(
                  RESTAURANT_INFO.whatsappMessage
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-[#25D366] hover:bg-[#20ba5a] text-white font-display text-base tracking-wide uppercase shadow-md"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Track / WhatsApp Order</span>
              </a>
            </div>
          </aside>
        </div>
      )}
    </>
  );
};

export default Navbar;
