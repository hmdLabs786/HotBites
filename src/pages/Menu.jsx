import React, { useState, useMemo, useRef } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Flame,
  SlidersHorizontal,
  ArrowUpDown,
  Plus,
  Check,
  Clock,
  Sparkles,
  X,
  ChevronRight,
  ChevronLeft,
  Utensils,
} from 'lucide-react';
import { MENU_ITEMS, CATEGORIES } from '../data/menuData';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import FoodImage from '../components/ui/FoodImage';
import { useCart } from '../context/CartContext';
import usePageTitle from '../utils/usePageTitle';

const Menu = () => {
  usePageTitle(
    'Full Flavor Menu | Hot Bites Karachi BBQ, Karahi & Burgers',
    'Browse our full Karachi restaurant menu featuring authentic Charcoal BBQ, sizzling Karahi, Handi, Biryani, and Burgers in Nazimabad.'
  );

  const [searchParams, setSearchParams] = useSearchParams();
  const activeCategoryParam = searchParams.get('category') || 'all';

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSpice, setSelectedSpice] = useState('all');
  const [sortBy, setSortBy] = useState('default');
  const [quickAddedId, setQuickAddedId] = useState(null);

  const scrollContainerRef = useRef(null);
  const { addToCart } = useCart();

  const handleCategoryChange = (slug) => {
    if (slug === 'all') {
      searchParams.delete('category');
      setSearchParams(searchParams);
    } else {
      setSearchParams({ category: slug });
    }
  };

  const scrollCategories = (direction) => {
    if (scrollContainerRef.current) {
      const scrollAmount = direction === 'left' ? -220 : 220;
      scrollContainerRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  const handleQuickAdd = (e, item) => {
    e.preventDefault();
    e.stopPropagation();

    const defaultVariant =
      item.variants && item.variants.length > 0 ? item.variants[0] : null;

    addToCart(item, 1, defaultVariant, [], item.spiceLevel, '');
    setQuickAddedId(item.id);
    setTimeout(() => setQuickAddedId(null), 1800);
  };

  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      let matchCategory = true;
      if (activeCategoryParam === 'deals') {
        matchCategory = Boolean(item.isDeal);
      } else if (activeCategoryParam !== 'all') {
        matchCategory =
          item.categoryId.toLowerCase() === activeCategoryParam.toLowerCase() ||
          item.category.toLowerCase() === activeCategoryParam.toLowerCase();
      }

      const matchSearch =
        searchTerm.trim() === '' ||
        item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.category.toLowerCase().includes(searchTerm.toLowerCase());

      const matchSpice =
        selectedSpice === 'all' || item.spiceLevel === selectedSpice;

      return matchCategory && matchSearch && matchSpice;
    }).sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      if (sortBy === 'rating') return (b.rating || 0) - (a.rating || 0);
      return 0;
    });
  }, [activeCategoryParam, searchTerm, selectedSpice, sortBy]);

  const dealCount = MENU_ITEMS.filter((i) => i.isDeal).length;

  return (
    <div className="pb-24 space-y-8 bg-[#080808] text-white min-h-screen">
      {/* ================= PAGE HEADER ================= */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 text-center space-y-3">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#161616] border border-brand-orange/40 text-brand-orange text-xs font-heading font-black tracking-widest uppercase shadow-ember">
          <Flame className="w-4 h-4 fill-brand-orange" />
          <span>NAZIMABAD NO. 5 • HOT BITES MENU</span>
        </div>
        <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl text-white uppercase tracking-tight">
          OUR FULL <span className="text-ember-gradient">FLAVOR VAULT</span>
        </h1>
        <p className="text-sm sm:text-base text-zinc-400 max-w-xl mx-auto font-sans leading-relaxed">
          From fiery live-coal skewers to thick-simmered handis, crispy golden broast, and rich Nalli Biryani, made fresh to order.
        </p>
      </div>

      {/* ================= STICKY QSR CATEGORY NAVIGATION BAR ================= */}
      <div className="sticky top-20 z-30 bg-[#080808]/95 backdrop-blur-xl border-y border-white/10 shadow-2xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative flex items-center">
          <button
            type="button"
            onClick={() => scrollCategories('left')}
            className="hidden md:flex items-center justify-center w-8 h-8 rounded-full bg-[#181818] text-zinc-400 hover:text-white mr-2 border border-white/10 shrink-0 hover:border-brand-orange transition-colors"
            aria-label="Scroll left"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <div
            ref={scrollContainerRef}
            className="flex items-center gap-2 overflow-x-auto py-3.5 scrollbar-none scroll-smooth w-full"
          >
            <button
              type="button"
              onClick={() => handleCategoryChange('all')}
              className={`
                px-5 py-2.5 rounded-full text-xs font-display tracking-wider whitespace-nowrap transition-all duration-200 shrink-0 flex items-center gap-2 uppercase
                ${activeCategoryParam === 'all'
                  ? 'bg-ember-gradient text-white shadow-ember ring-2 ring-amber-400/40 scale-105'
                  : 'bg-[#161616] text-zinc-300 hover:text-white hover:bg-white/10 border border-white/5'
                }
              `}
            >
              <span>All Items</span>
              <span className="text-[10px] opacity-75 font-sans">({MENU_ITEMS.length})</span>
            </button>

            <button
              type="button"
              onClick={() => handleCategoryChange('deals')}
              className={`
                px-5 py-2.5 rounded-full text-xs font-display tracking-wider whitespace-nowrap transition-all duration-200 shrink-0 flex items-center gap-2 uppercase
                ${activeCategoryParam === 'deals'
                  ? 'bg-gradient-to-r from-red-600 via-brand-orange to-amber-500 text-white shadow-ember ring-2 ring-amber-400/50 scale-105'
                  : 'bg-red-950/40 text-orange-300 hover:text-white border border-red-500/40 hover:border-red-500/70'
                }
              `}
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-pulse" />
              <span>🔥 Hot Deals</span>
              <span className="text-[10px] font-black px-1.5 py-0.5 rounded-full bg-red-600 text-white font-sans">
                {dealCount}
              </span>
            </button>

            {CATEGORIES.filter((c) => !c.isSpecial).map((cat) => {
              const isActive = activeCategoryParam.toLowerCase() === cat.slug.toLowerCase();
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleCategoryChange(cat.slug)}
                  className={`
                    px-5 py-2.5 rounded-full text-xs font-display tracking-wider whitespace-nowrap transition-all duration-200 shrink-0 flex items-center gap-2 uppercase
                    ${isActive
                      ? 'bg-ember-gradient text-white shadow-ember ring-2 ring-amber-400/40 scale-105'
                      : 'bg-[#161616] text-zinc-300 hover:text-white hover:bg-white/10 border border-white/5'
                    }
                  `}
                >
                  <span>{cat.name}</span>
                  <span className="text-[10px] opacity-75 font-sans">({cat.itemCount})</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => scrollCategories('right')}
            className="hidden md:flex items-center justify-center w-8 h-8 rounded-full bg-[#181818] text-zinc-400 hover:text-white ml-2 border border-white/10 shrink-0 hover:border-brand-orange transition-colors"
            aria-label="Scroll right"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* ================= SEARCH & CONTROLS ================= */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="bg-[#121212] border border-white/10 rounded-2xl p-4 sm:p-5 space-y-3 shadow-lg">
          <div className="flex flex-col md:flex-row gap-3 items-center justify-between">
            <div className="relative w-full md:max-w-md">
              <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                placeholder="Search burgers, biryani, karahi, tikka..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-[#181818] text-white placeholder-zinc-500 text-xs sm:text-sm border border-brand-border focus:outline-none focus:border-brand-orange focus:ring-1 focus:ring-brand-orange transition-colors font-sans"
              />
              {searchTerm && (
                <button
                  type="button"
                  onClick={() => setSearchTerm('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white p-0.5"
                  aria-label="Clear search"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <div className="flex items-center gap-3 w-full md:w-auto">
              <div className="flex items-center gap-2 w-1/2 md:w-auto">
                <span className="text-xs text-zinc-400 uppercase font-bold tracking-wider hidden sm:inline font-heading">
                  Heat:
                </span>
                <select
                  value={selectedSpice}
                  onChange={(e) => setSelectedSpice(e.target.value)}
                  className="w-full md:w-auto px-3.5 py-2.5 rounded-xl bg-[#181818] text-white text-xs font-semibold border border-brand-border focus:outline-none focus:border-brand-orange cursor-pointer"
                >
                  <option value="all">All Heat Levels</option>
                  <option value="None">Non-Spicy</option>
                  <option value="Mild">Mild Heat</option>
                  <option value="Medium">Medium Spicy</option>
                  <option value="Hot">Hot & Spicy</option>
                  <option value="Fiery">Extra Fiery 🔥</option>
                </select>
              </div>

              <div className="flex items-center gap-2 w-1/2 md:w-auto">
                <span className="text-xs text-zinc-400 uppercase font-bold tracking-wider hidden sm:inline font-heading">
                  Sort:
                </span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full md:w-auto px-3.5 py-2.5 rounded-xl bg-[#181818] text-white text-xs font-semibold border border-brand-border focus:outline-none focus:border-brand-orange cursor-pointer"
                >
                  <option value="default">Featured First</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                </select>
              </div>
            </div>
          </div>

          {(searchTerm || selectedSpice !== 'all' || activeCategoryParam !== 'all') && (
            <div className="pt-3 border-t border-white/5 flex flex-wrap items-center justify-between text-xs text-zinc-400 gap-2">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-bold text-zinc-300">Active filters:</span>
                {activeCategoryParam !== 'all' && (
                  <span className="px-2.5 py-0.5 rounded-full bg-brand-surface text-brand-orange font-bold border border-brand-orange/30">
                    Category: {activeCategoryParam === 'deals' ? 'Hot Deals' : activeCategoryParam}
                  </span>
                )}
                {selectedSpice !== 'all' && (
                  <span className="px-2.5 py-0.5 rounded-full bg-brand-surface text-brand-yellow font-bold border border-brand-yellow/30">
                    Spice: {selectedSpice}
                  </span>
                )}
                {searchTerm && (
                  <span className="px-2.5 py-0.5 rounded-full bg-brand-surface text-white font-medium border border-white/10">
                    "{searchTerm}"
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={() => {
                  setSearchTerm('');
                  setSelectedSpice('all');
                  handleCategoryChange('all');
                }}
                className="text-brand-orange hover:text-brand-yellow font-heading font-bold uppercase tracking-wider text-[11px]"
              >
                Reset All Filters
              </button>
            </div>
          )}
        </div>

        <div className="flex items-center justify-between text-xs text-zinc-400 px-1">
          <span>
            Displaying <strong className="text-white font-bold">{filteredItems.length}</strong> items
          </span>
          <span className="hidden sm:inline text-zinc-500 font-medium">
            Nazimabad No. 5 Kitchen • Freshly Prepared Daily
          </span>
        </div>

        {/* ================= MODERN QSR KIOSK GRID ================= */}
        {filteredItems.length > 0 ? (
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            <AnimatePresence>
              {filteredItems.map((item) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  key={item.id}
                >
                  <Card className="flex flex-col h-full group bg-[#121212] border-white/10 hover:border-brand-orange/70 hover:shadow-qsr-pop transition-all duration-300">
                    <div className="relative h-56 overflow-hidden bg-[#181818]">
                      <FoodImage
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover group-hover:scale-110 group-hover:-rotate-1 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-transparent to-black/35 pointer-events-none" />

                      <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                        <Badge variant="category" size="sm">
                          {item.category}
                        </Badge>
                        {item.prepTime && (
                          <span className="inline-flex items-center gap-1 text-[10px] font-medium px-2 py-0.5 rounded-full bg-black/70 backdrop-blur-sm text-zinc-300 border border-white/10">
                            <Clock className="w-2.5 h-2.5 text-brand-yellow" />
                            <span>{item.prepTime}</span>
                          </span>
                        )}
                      </div>

                      <div className="absolute top-3 right-3 flex flex-col items-end gap-1 pointer-events-none">
                        {item.isDeal && (
                          <span className="px-2.5 py-0.5 rounded-full bg-gradient-to-r from-red-600 to-amber-500 text-white font-display text-[11px] shadow-ember tracking-wide uppercase">
                            {item.dealBadge || 'HOT DEAL'}
                          </span>
                        )}
                        {item.isPopular && !item.isDeal && (
                          <span className="px-2 py-0.5 rounded-full bg-brand-orange text-white font-display text-[11px] shadow-ember tracking-wide uppercase">
                            BESTSELLER
                          </span>
                        )}
                      </div>

                      <div className="absolute bottom-2.5 left-3 pointer-events-none">
                        {item.spiceLevel !== 'None' && (
                          <Badge spiceLevel={item.spiceLevel} size="sm" />
                        )}
                      </div>
                    </div>

                    <div className="p-5 flex-grow flex flex-col justify-between space-y-4">
                      <div className="space-y-1.5">
                        <Link
                          to={`/product/${item.id}`}
                          className="font-display text-2xl text-white hover:text-brand-orange transition-colors block line-clamp-1 tracking-wide uppercase"
                        >
                          {item.name}
                        </Link>

                        <p className="text-xs text-zinc-400 line-clamp-2 leading-relaxed font-sans">
                          {item.description}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-white/5 flex items-center justify-between">
                        <div>
                          <div className="flex items-center gap-1.5">
                            <span className="text-[10px] text-zinc-500 uppercase tracking-widest block font-bold font-heading">
                              {item.variants && item.variants.length > 1 ? 'From' : 'Price'}
                            </span>
                            {item.originalPrice && (
                              <span className="text-[11px] text-zinc-500 line-through">
                                Rs. {item.originalPrice}
                              </span>
                            )}
                          </div>
                          <div className="font-display text-2xl text-brand-orange">
                            Rs. {item.price.toLocaleString()}
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <Button
                            to={`/product/${item.id}`}
                            variant="secondary"
                            size="sm"
                            className="text-xs font-bold uppercase tracking-wider bg-[#181818] hover:bg-[#222] border-white/10"
                          >
                            Customize
                          </Button>

                          <motion.div whileTap={{ scale: 0.9 }}>
                            <Button
                              variant={quickAddedId === item.id ? 'secondary' : 'primary'}
                              size="sm"
                              onClick={(e) => handleQuickAdd(e, item)}
                              icon={quickAddedId === item.id ? Check : Plus}
                              title="Quick Add with standard portion"
                              className="font-heading font-black text-xs uppercase tracking-wider shadow-ember"
                            >
                              {quickAddedId === item.id ? 'Added' : 'Quick Add'}
                            </Button>
                          </motion.div>
                        </div>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <div className="rounded-3xl border border-dashed border-white/10 p-12 text-center max-w-lg mx-auto space-y-4 bg-[#121212]">
            <div className="w-16 h-16 rounded-2xl bg-[#181818] border border-white/10 mx-auto flex items-center justify-center text-brand-orange shadow-ember">
              <Search className="w-8 h-8" />
            </div>
            <h3 className="font-display text-2xl text-white uppercase tracking-tight">
              NO DISHES FOUND
            </h3>
            <p className="text-xs text-zinc-400 leading-relaxed font-sans">
              We couldn't find any items matching your active search or spice filters. Try searching for "Zinger", "Karahi", or "Biryani".
            </p>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setSearchTerm('');
                setSelectedSpice('all');
                handleCategoryChange('all');
              }}
              className="font-heading font-bold"
            >
              Reset Filters
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Menu;
