import React, { useState, useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Search, Flame, SlidersHorizontal, ArrowUpDown, Plus, Check } from 'lucide-react';
import { MENU_ITEMS, CATEGORIES } from '../data/menuData';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import { useCart } from '../context/CartContext';

const Menu = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeCategoryParam = searchParams.get('category') || 'all';

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSpice, setSelectedSpice] = useState('all');
  const [sortBy, setSortBy] = useState('default');
  const [addedItemFeedback, setAddedItemFeedback] = useState(null);

  const { addToCart } = useCart();

  const handleCategoryChange = (slug) => {
    if (slug === 'all') {
      searchParams.delete('category');
      setSearchParams(searchParams);
    } else {
      setSearchParams({ category: slug });
    }
  };

  const handleQuickAdd = (item) => {
    addToCart(item, 1);
    setAddedItemFeedback(item.id);
    setTimeout(() => setAddedItemFeedback(null), 1800);
  };

  // Filtered and sorted menu items
  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      // Category match
      const matchCategory =
        activeCategoryParam === 'all' ||
        item.categoryId.toLowerCase() === activeCategoryParam.toLowerCase();

      // Search match
      const matchSearch =
        searchTerm.trim() === '' ||
        item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.description.toLowerCase().includes(searchTerm.toLowerCase());

      // Spice level match
      const matchSpice =
        selectedSpice === 'all' || item.spiceLevel === selectedSpice;

      return matchCategory && matchSearch && matchSpice;
    }).sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      return 0;
    });
  }, [activeCategoryParam, searchTerm, selectedSpice, sortBy]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-surface border border-brand-orange/40 text-brand-orange text-xs font-heading font-semibold">
          <Flame className="w-3.5 h-3.5 fill-brand-orange" />
          <span>Hot Bites Karachi Official Menu</span>
        </div>
        <h1 className="font-heading font-black text-3xl sm:text-5xl text-white">
          Our Full <span className="text-ember-gradient">Flavor Menu</span>
        </h1>
        <p className="text-sm text-zinc-400">
          From fiery flame-grilled BBQ to rich Handis and crispy broast, all prepared fresh to order in Nazimabad No. 5.
        </p>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-[#141414] border border-white/10 rounded-2xl p-4 sm:p-5 space-y-4">
        {/* Search & Sort Row */}
        <div className="flex flex-col md:flex-row gap-3 items-center justify-between">
          {/* Search Input */}
          <div className="relative w-full md:max-w-md">
            <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              placeholder="Search burgers, biryani, karahi, tikka..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-brand-surface text-white placeholder-zinc-500 text-sm border border-brand-border focus:outline-none focus:border-brand-orange focus:ring-1 focus:ring-brand-orange transition-colors"
            />
            {searchTerm && (
              <button
                type="button"
                onClick={() => setSearchTerm('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-zinc-400 hover:text-white"
              >
                Clear
              </button>
            )}
          </div>

          {/* Spice & Sort Selectors */}
          <div className="flex items-center gap-3 w-full md:w-auto">
            {/* Spice Filter */}
            <div className="flex items-center gap-2 w-1/2 md:w-auto">
              <span className="text-xs text-zinc-400 whitespace-nowrap hidden sm:inline">Spice:</span>
              <select
                value={selectedSpice}
                onChange={(e) => setSelectedSpice(e.target.value)}
                className="w-full md:w-auto px-3 py-2.5 rounded-xl bg-brand-surface text-white text-xs font-medium border border-brand-border focus:outline-none focus:border-brand-orange"
              >
                <option value="all">All Spice Levels</option>
                <option value="None">Non-Spicy</option>
                <option value="Mild">Mild</option>
                <option value="Medium">Medium</option>
                <option value="Hot">Hot</option>
                <option value="Fiery">Extra Fiery 🔥</option>
              </select>
            </div>

            {/* Sort Filter */}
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

        {/* Category Pills Navigation */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none pt-2 border-t border-white/5">
          <button
            type="button"
            onClick={() => handleCategoryChange('all')}
            className={`
              px-4 py-2 rounded-xl text-xs font-heading font-semibold whitespace-nowrap transition-all duration-200
              ${activeCategoryParam === 'all'
                ? 'bg-ember-gradient text-white shadow-ember'
                : 'bg-brand-surface text-zinc-300 hover:text-white hover:bg-white/10 border border-white/5'
              }
            `}
          >
            All Items ({MENU_ITEMS.length})
          </button>

          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => handleCategoryChange(cat.slug)}
              className={`
                px-4 py-2 rounded-xl text-xs font-heading font-semibold whitespace-nowrap transition-all duration-200
                ${activeCategoryParam.toLowerCase() === cat.slug.toLowerCase()
                  ? 'bg-ember-gradient text-white shadow-ember'
                  : 'bg-brand-surface text-zinc-300 hover:text-white hover:bg-white/10 border border-white/5'
                }
              `}
            >
              {cat.name} ({cat.itemCount})
            </button>
          ))}
        </div>
      </div>

      {/* Results Count & Current Filter info */}
      <div className="flex items-center justify-between text-xs text-zinc-400">
        <span>Showing <strong className="text-white">{filteredItems.length}</strong> items</span>
        {(searchTerm || selectedSpice !== 'all' || activeCategoryParam !== 'all') && (
          <button
            type="button"
            onClick={() => {
              setSearchTerm('');
              setSelectedSpice('all');
              handleCategoryChange('all');
            }}
            className="text-brand-orange hover:underline font-semibold"
          >
            Reset Filters
          </button>
        )}
      </div>

      {/* Menu Grid */}
      {filteredItems.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <Card key={item.id} className="flex flex-col h-full group">
              {/* Product Thumbnail */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#161616] via-transparent to-black/30" />

                {/* Badges Overlay */}
                <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                  <Badge variant="category" size="sm">
                    {item.category}
                  </Badge>
                  {item.spiceLevel !== 'None' && (
                    <Badge spiceLevel={item.spiceLevel} size="sm" />
                  )}
                </div>

                {item.isPopular && (
                  <div className="absolute top-3 right-3">
                    <Badge variant="popular" size="sm">
                      Best Seller
                    </Badge>
                  </div>
                )}
              </div>

              {/* Product Body */}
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

                {/* Price and Actions */}
                <div className="pt-3 border-t border-white/5 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-zinc-500 uppercase tracking-wider block">Price</span>
                    <div className="font-heading font-black text-xl text-brand-orange">
                      Rs. {item.price.toLocaleString()}
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Button
                      to={`/product/${item.id}`}
                      variant="ghost"
                      size="sm"
                      className="text-xs"
                    >
                      Customize
                    </Button>

                    <Button
                      variant={addedItemFeedback === item.id ? 'secondary' : 'primary'}
                      size="sm"
                      onClick={() => handleQuickAdd(item)}
                      icon={addedItemFeedback === item.id ? Check : Plus}
                    >
                      {addedItemFeedback === item.id ? 'Added' : 'Add'}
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
          <h3 className="font-heading font-bold text-xl text-white">No dishes matched your criteria</h3>
          <p className="text-xs text-zinc-400">
            We couldn't find any dishes matching "{searchTerm || selectedSpice}". Try browsing all items or clearing your filters.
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
            Clear All Filters
          </Button>
        </div>
      )}
    </div>
  );
};

export default Menu;
