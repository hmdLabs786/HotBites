import React, { useState, useMemo, useRef } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Search, Flame, SlidersHorizontal, ArrowUpDown, Plus, Check, Clock, Sparkles, X, ChevronRight, ChevronLeft } from 'lucide-react';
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
      const scrollAmount = direction === 'left' ? -200 : 200;
      scrollContainerRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  const handleQuickAdd = (e, item) => {
    e.preventDefault();
    e.stopPropagation();

    // Default to the first portion/variant if available
    const defaultVariant = item.variants && item.variants.length > 0 ? item.variants[0] : null;

    addToCart(item, 1, defaultVariant, [], item.spiceLevel, '');
    setQuickAddedId(item.id);
    setTimeout(() => setQuickAddedId(null), 1800);
  };

  // Filtered and sorted menu items
  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      // Category match
      let matchCategory = true;
      if (activeCategoryParam === 'deals') {
        matchCategory = Boolean(item.isDeal);
      } else if (activeCategoryParam !== 'all') {
        matchCategory =
          item.categoryId.toLowerCase() === activeCategoryParam.toLowerCase() ||
          item.category.toLowerCase() === activeCategoryParam.toLowerCase();
      }

      // Search match
      const matchSearch =
        searchTerm.trim() === '' ||
        item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.category.toLowerCase().includes(searchTerm.toLowerCase());

      // Spice level match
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
    <div className="pb-20 space-y-8">
      {/* Page Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 text-center space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-surface border border-brand-orange/40 text-brand-orange text-xs font-heading font-semibold">
          <Flame className="w-3.5 h-3.5 fill-brand-orange" />
          <span>Hot Bites Karachi Official Menu</span>
        </div>
        <h1 className="font-heading font-black text-3xl sm:text-5xl text-white">
          Our Full <span className="text-ember-gradient">Flavor Menu</span>
        </h1>
        <p className="text-sm text-zinc-400 max-w-xl mx-auto">
          From fiery flame-grilled BBQ to rich Handis, crispy broast, and aromatic biryani, all prepared fresh to order in Nazimabad No. 5.
        </p>
      </div>

      {/* STICKY CATEGORY NAVIGATION BAR */}
      <div className="sticky top-20 z-30 bg-[#0B0B0B]/95 backdrop-blur-md border-y border-white/10 shadow-lg shadow-black/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative flex items-center">
          {/* Left scroll arrow on desktop */}
          <button
            type="button"
            onClick={() => scrollCategories('left')}
            className="hidden md:flex items-center justify-center w-8 h-8 rounded-full bg-brand-surface text-zinc-400 hover:text-white mr-2 border border-white/10 shrink-0"
            aria-label="Scroll left"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          {/* Scrollable pill container */}
          <div
            ref={scrollContainerRef}
            className="flex items-center gap-2 overflow-x-auto py-3.5 scrollbar-none scroll-smooth w-full"
          >
            {/* All Items Pill */}
            <button
              type="button"
              onClick={() => handleCategoryChange('all')}
              className={`
                px-4 py-2 rounded-xl text-xs font-heading font-semibold whitespace-nowrap transition-all duration-200 shrink-0 flex items-center gap-1.5
                ${activeCategoryParam === 'all'
                  ? 'bg-ember-gradient text-white shadow-ember ring-1 ring-amber-400/30'
                  : 'bg-brand-surface text-zinc-300 hover:text-white hover:bg-white/10 border border-white/5'
                }
              `}
            >
              <span>All Items</span>
              <span className="text-[10px] opacity-75">({MENU_ITEMS.length})</span>
            </button>

            {/* Hot Deals Special Tab */}
            <button
              type="button"
              onClick={() => handleCategoryChange('deals')}
              className={`
                px-4 py-2 rounded-xl text-xs font-heading font-semibold whitespace-nowrap transition-all duration-200 shrink-0 flex items-center gap-1.5
                ${activeCategoryParam === 'deals'
                  ? 'bg-gradient-to-r from-red-600 to-amber-500 text-white shadow-ember ring-1 ring-amber-400/40'
                  : 'bg-red-950/40 text-orange-300 hover:text-white border border-red-500/30 hover:border-red-500/60'
                }
              `}
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-pulse" />
              <span>🔥 Hot Deals</span>
              <span className="text-[10px] font-bold px-1.5 py-0.2 rounded-full bg-red-600/60 text-white">
                {dealCount}
              </span>
            </button>

            {/* Individual Categories */}
            {CATEGORIES.filter((c) => !c.isSpecial).map((cat) => {
              const isActive = activeCategoryParam.toLowerCase() === cat.slug.toLowerCase();
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleCategoryChange(cat.slug)}
                  className={`
                    px-4 py-2 rounded-xl text-xs font-heading font-semibold whitespace-nowrap transition-all duration-200 shrink-0 flex items-center gap-1.5
                    ${isActive
                      ? 'bg-ember-gradient text-white shadow-ember ring-1 ring-amber-400/30'
                      : 'bg-brand-surface text-zinc-300 hover:text-white hover:bg-white/10 border border-white/5'
                    }
                  `}
                >
                  <span>{cat.name}</span>
                  <span className="text-[10px] opacity-75">({cat.itemCount})</span>
                </button>
              );
            })}
          </div>

          {/* Right scroll arrow on desktop */}
          <button
            type="button"
            onClick={() => scrollCategories('right')}
            className="hidden md:flex items-center justify-center w-8 h-8 rounded-full bg-brand-surface text-zinc-400 hover:text-white ml-2 border border-white/10 shrink-0"
            aria-label="Scroll right"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Search & Filter Controls Bar */}
        <div className="bg-[#141414] border border-white/10 rounded-2xl p-4 space-y-3">
          <div className="flex flex-col md:flex-row gap-3 items-center justify-between">
            {/* Search Input */}
            <div className="relative w-full md:max-w-md">
              <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                placeholder="Search burgers, biryani, karahi, tikka..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-brand-surface text-white placeholder-zinc-500 text-xs sm:text-sm border border-brand-border focus:outline-none focus:border-brand-orange focus:ring-1 focus:ring-brand-orange transition-colors"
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

            {/* Filter Selectors Row */}
            <div className="flex items-center gap-3 w-full md:w-auto">
              {/* Spice Filter */}
              <div className="flex items-center gap-2 w-1/2 md:w-auto">
                <span className="text-xs text-zinc-400 whitespace-nowrap hidden sm:inline">Spice:</span>
                <select
                  value={selectedSpice}
                  onChange={(e) => setSelectedSpice(e.target.value)}
                  className="w-full md:w-auto px-3 py-2.5 rounded-xl bg-brand-surface text-white text-xs font-medium border border-brand-border focus:outline-none focus:border-brand-orange"
                >
                  <option value="all">All Heat Levels</option>
                  <option value="None">Non-Spicy</option>
                  <option value="Mild">Mild Heat</option>
                  <option value="Medium">Medium Spicy</option>
                  <option value="Hot">Hot & Spicy</option>
                  <option value="Fiery">Extra Fiery 🔥</option>
                </select>
              </div>

              {/* Sort Selector */}
              <div className="flex items-center gap-2 w-1/2 md:w-auto">
                <span className="text-xs text-zinc-400 whitespace-nowrap hidden sm:inline">Sort:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full md:w-auto px-3 py-2.5 rounded-xl bg-brand-surface text-white text-xs font-medium border border-brand-border focus:outline-none focus:border-brand-orange"
                >
                  <option value="default">Featured First</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                </select>
              </div>
            </div>
          </div>

          {/* Active Filter Indicators */}
          {(searchTerm || selectedSpice !== 'all' || activeCategoryParam !== 'all') && (
            <div className="pt-2 border-t border-white/5 flex flex-wrap items-center justify-between text-xs text-zinc-400 gap-2">
              <div className="flex items-center gap-2">
                <span>Active filters:</span>
                {activeCategoryParam !== 'all' && (
                  <span className="px-2 py-0.5 rounded bg-brand-surface text-brand-orange font-medium border border-brand-orange/30">
                    Category: {activeCategoryParam === 'deals' ? 'Hot Deals' : activeCategoryParam}
                  </span>
                )}
                {selectedSpice !== 'all' && (
                  <span className="px-2 py-0.5 rounded bg-brand-surface text-brand-yellow font-medium border border-brand-yellow/30">
                    Spice: {selectedSpice}
                  </span>
                )}
                {searchTerm && (
                  <span className="px-2 py-0.5 rounded bg-brand-surface text-white font-medium border border-white/10">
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
                className="text-brand-orange hover:underline font-semibold"
              >
                Reset All Filters
              </button>
            </div>
          )}
        </div>

        {/* Results Counter */}
        <div className="flex items-center justify-between text-xs text-zinc-400">
          <span>
            Showing <strong className="text-white font-bold">{filteredItems.length}</strong> delicious dishes
          </span>
          <span className="hidden sm:inline text-zinc-500">
            Click "Customize" for portions, spice level & add-ons
          </span>
        </div>

        {/* Product Cards Grid */}
        {filteredItems.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => (
              <Card key={item.id} className="flex flex-col h-full group hover:border-brand-orange/50 transition-all duration-300">
                {/* Product Image Showcase */}
                <div className="relative h-52 overflow-hidden bg-brand-surface">
                  <FoodImage
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#161616] via-transparent to-black/40 pointer-events-none" />

                  {/* Top Left Badges: Category & Prep Time */}
                  <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 pointer-events-none">
                    <Badge variant="category" size="sm">
                      {item.category}
                    </Badge>
                    {item.prepTime && (
                      <span className="inline-flex items-center gap-1 text-[10px] font-medium px-2 py-0.5 rounded-full bg-black/60 backdrop-blur-sm text-zinc-300 border border-white/10">
                        <Clock className="w-2.5 h-2.5 text-brand-yellow" />
                        <span>{item.prepTime}</span>
                      </span>
                    )}
                  </div>

                  {/* Top Right Badges: Deal / Bestseller */}
                  <div className="absolute top-3 right-3 flex flex-col items-end gap-1 pointer-events-none">
                    {item.isDeal && (
                      <span className="px-2.5 py-0.5 rounded-full bg-gradient-to-r from-red-600 to-amber-500 text-white font-heading font-black text-[11px] shadow-ember tracking-wide">
                        {item.dealBadge || 'HOT DEAL'}
                      </span>
                    )}
                    {item.isPopular && !item.isDeal && (
                      <Badge variant="popular" size="sm">
                        Best Seller
                      </Badge>
                    )}
                  </div>

                  {/* Bottom Image Overlay: Spice Badge */}
                  <div className="absolute bottom-2.5 left-3 pointer-events-none">
                    {item.spiceLevel !== 'None' && (
                      <Badge spiceLevel={item.spiceLevel} size="sm" />
                    )}
                  </div>
                </div>

                {/* Card Content Body */}
                <div className="p-5 flex-grow flex flex-col justify-between space-y-4">
                  <div className="space-y-1.5">
                    <Link
                      to={`/product/${item.id}`}
                      className="font-heading font-bold text-lg text-white hover:text-brand-orange transition-colors block line-clamp-1"
                    >
                      {item.name}
                    </Link>

                    <p className="text-xs text-zinc-400 line-clamp-2 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  {/* Pricing and Action Buttons */}
                  <div className="pt-3 border-t border-white/5 flex items-center justify-between">
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-[10px] text-zinc-500 uppercase tracking-wider block">
                          {item.variants && item.variants.length > 1 ? 'From' : 'Price'}
                        </span>
                        {item.originalPrice && (
                          <span className="text-[11px] text-zinc-500 line-through">
                            Rs. {item.originalPrice}
                          </span>
                        )}
                      </div>
                      <div className="font-heading font-black text-xl text-brand-orange">
                        Rs. {item.price.toLocaleString()}
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <Button
                        to={`/product/${item.id}`}
                        variant="secondary"
                        size="sm"
                        className="text-xs"
                      >
                        Customize
                      </Button>

                      <Button
                        variant={quickAddedId === item.id ? 'secondary' : 'primary'}
                        size="sm"
                        onClick={(e) => handleQuickAdd(e, item)}
                        icon={quickAddedId === item.id ? Check : Plus}
                        title="Quick Add with standard portion"
                      >
                        {quickAddedId === item.id ? 'Added' : 'Quick Add'}
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          /* Empty Search State */
          <div className="rounded-2xl border border-dashed border-white/10 p-12 text-center max-w-lg mx-auto space-y-4">
            <div className="w-16 h-16 rounded-2xl bg-brand-surface mx-auto flex items-center justify-center text-zinc-500">
              <Search className="w-8 h-8" />
            </div>
            <h3 className="font-heading font-bold text-xl text-white">No dishes found</h3>
            <p className="text-xs text-zinc-400 leading-relaxed">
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
