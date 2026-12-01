import React, { useState, useMemo, useRef, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import {
  Search,
  Flame,
  Plus,
  Minus,
  Trash2,
  ShoppingBag,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  X,
  Sparkles,
} from 'lucide-react';
import { MENU_ITEMS, CATEGORIES, FALLBACK_FOOD_IMAGE } from '../data/menuData';
import FoodImage from '../components/ui/FoodImage';
import ProductCard from '../components/ui/ProductCard';
import { useCart } from '../context/CartContext';
import usePageTitle from '../utils/usePageTitle';

const Menu = () => {
  usePageTitle(
    'Menu | Hot Bites Karachi — Fast Food, BBQ, Karahi & Biryani',
    'Order online from Hot Bites Nazimabad No. 5. Browse Zinger burgers, Charcoal BBQ, Karahi, Handi, Biryani & Deals.'
  );

  const [searchParams, setSearchParams] = useSearchParams();
  const activeCategoryParam = searchParams.get('category') || 'all';
  const urlQuery = searchParams.get('q') || '';

  const [searchTerm, setSearchTerm] = useState(urlQuery);
  const [quickAddedId, setQuickAddedId] = useState(null);
  const scrollContainerRef = useRef(null);

  const {
    cartItems,
    addToCart,
    updateQuantity,
    removeFromCart,
    getCartCount,
    getCartSubtotal,
  } = useCart();

  useEffect(() => {
    setSearchTerm(urlQuery);
  }, [urlQuery]);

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
      const scrollAmount = direction === 'left' ? -240 : 240;
      scrollContainerRef.current.scrollBy({
        left: scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  const handleQuickAdd = (e, item) => {
    e.preventDefault();
    e.stopPropagation();
    const defaultVariant =
      item.variants && item.variants.length > 0 ? item.variants[0] : null;
    addToCart(item, 1, defaultVariant, [], item.spiceLevel, '');
    setQuickAddedId(item.id);
    setTimeout(() => setQuickAddedId(null), 1500);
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

      const q = searchTerm.trim().toLowerCase();
      const matchSearch =
        q === '' ||
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);

      return matchCategory && matchSearch;
    });
  }, [activeCategoryParam, searchTerm]);

  const groupedSections = useMemo(() => {
    if (activeCategoryParam !== 'all' || searchTerm.trim() !== '') {
      const label =
        activeCategoryParam === 'deals'
          ? 'HOT DEALS'
          : activeCategoryParam === 'all'
          ? 'SEARCH RESULTS'
          : CATEGORIES.find(
              (c) => c.slug.toLowerCase() === activeCategoryParam.toLowerCase()
            )?.name || activeCategoryParam;
      return [{ id: activeCategoryParam, title: label, items: filteredItems }];
    }

    const sections = [];
    const deals = filteredItems.filter((i) => i.isDeal);
    if (deals.length > 0) {
      sections.push({ id: 'deals', title: 'HOT DEALS', items: deals });
    }

    CATEGORIES.forEach((cat) => {
      const catItems = filteredItems.filter(
        (i) => i.categoryId === cat.id && !i.isDeal
      );
      if (catItems.length > 0) {
        sections.push({ id: cat.id, title: cat.name, items: catItems });
      }
    });

    return sections;
  }, [filteredItems, activeCategoryParam, searchTerm]);

  const totalCount = getCartCount ? getCartCount() : 0;
  const subtotal = typeof getCartSubtotal === 'function' ? getCartSubtotal() : 0;

  return (
    <div className="bg-[#080808] text-white min-h-screen pb-24">
      <div className="sticky top-20 z-30 bg-[#0A0A0A]/95 backdrop-blur-xl border-b border-white/10 shadow-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative flex items-center">
          <button
            type="button"
            onClick={() => scrollCategories('left')}
            className="hidden md:flex items-center justify-center w-8 h-8 rounded-full bg-[#161616] text-zinc-400 hover:text-white mr-2 border border-white/10 shrink-0 hover:border-brand-orange transition-colors cursor-pointer"
            aria-label="Scroll left"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <div
            ref={scrollContainerRef}
            className="flex items-center gap-2.5 overflow-x-auto py-3 scrollbar-none scroll-smooth w-full"
          >
            <button
              type="button"
              onClick={() => handleCategoryChange('all')}
              className={`px-4 py-2 rounded-xl text-xs font-display tracking-wider whitespace-nowrap transition-all shrink-0 flex items-center gap-2 uppercase cursor-pointer ${
                activeCategoryParam === 'all'
                  ? 'bg-brand-orange text-white shadow-ember'
                  : 'bg-[#161616] text-zinc-300 hover:text-white border border-white/10'
              }`}
            >
              <span>ALL</span>
            </button>

            <button
              type="button"
              onClick={() => handleCategoryChange('deals')}
              className={`px-4 py-2 rounded-xl text-xs font-display tracking-wider whitespace-nowrap transition-all shrink-0 flex items-center gap-1.5 uppercase cursor-pointer ${
                activeCategoryParam === 'deals'
                  ? 'bg-gradient-to-r from-red-600 to-brand-orange text-white shadow-ember'
                  : 'bg-[#161616] text-brand-yellow hover:text-white border border-brand-orange/30'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>HOT DEALS</span>
            </button>

            {CATEGORIES.filter((c) => !c.isSpecial && c.slug !== 'deals').map((cat) => {
              const isActive =
                activeCategoryParam.toLowerCase() === cat.slug.toLowerCase();
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleCategoryChange(cat.slug)}
                  className={`pr-4 pl-1.5 py-1.5 rounded-xl text-xs font-display tracking-wider whitespace-nowrap transition-all shrink-0 flex items-center gap-2 uppercase cursor-pointer ${
                    isActive
                      ? 'bg-brand-orange text-white shadow-ember'
                      : 'bg-[#161616] text-zinc-300 hover:text-white border border-white/10'
                  }`}
                >
                  <img
                    src={cat.image || FALLBACK_FOOD_IMAGE}
                    alt={cat.name}
                    className="w-6 h-6 rounded-lg object-cover"
                  />
                  <span>{cat.name}</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => scrollCategories('right')}
            className="hidden md:flex items-center justify-center w-8 h-8 rounded-full bg-[#161616] text-zinc-400 hover:text-white ml-2 border border-white/10 shrink-0 hover:border-brand-orange transition-colors cursor-pointer"
            aria-label="Scroll right"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 space-y-10">
            {groupedSections.length > 0 && filteredItems.length > 0 ? (
              groupedSections.map((section) => (
                <section key={section.id} className="space-y-5">
                  <div className="flex items-center justify-between border-b border-white/10 pb-3">
                    <div className="flex items-center gap-3">
                      <span className="w-1.5 h-7 bg-brand-orange rounded-full" />
                      <h2 className="font-display text-2xl sm:text-3xl text-white uppercase tracking-wide">
                        {section.title}
                      </h2>
                    </div>
                    <span className="text-xs font-heading font-bold text-zinc-400 uppercase">
                      {section.items.length} Items
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                    {section.items.map((item) => (
                      <ProductCard
                        key={item.id}
                        item={item}
                        onQuickAdd={handleQuickAdd}
                        isAdded={quickAddedId === item.id}
                      />
                    ))}
                  </div>
                </section>
              ))
            ) : (
              <div className="rounded-2xl border border-dashed border-white/10 bg-[#161616] p-12 text-center space-y-4">
                <Search className="w-10 h-10 text-brand-orange mx-auto" />
                <h3 className="font-display text-2xl text-white uppercase">
                  NO DISHES FOUND
                </h3>
                <p className="text-xs text-zinc-400 max-w-sm mx-auto">
                  Try searching for "Zinger", "Tikka", "Karahi", or "Biryani".
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchTerm('');
                    handleCategoryChange('all');
                  }}
                  className="px-5 py-2.5 rounded-xl bg-brand-orange text-white font-display text-sm tracking-wider uppercase cursor-pointer"
                >
                  RESET FILTERS
                </button>
              </div>
            )}
          </div>

          <aside className="lg:col-span-4 lg:sticky lg:top-36">
            <div className="rounded-2xl bg-[#161616] border border-white/10 overflow-hidden shadow-2xl flex flex-col">
              <div className="px-5 py-4 border-b border-white/10 flex items-center justify-between bg-[#121212]">
                <div className="flex items-center gap-2.5">
                  <ShoppingBag className="w-5 h-5 text-brand-orange" />
                  <h3 className="font-display text-xl text-white uppercase tracking-wide">
                    ORDER DETAILS
                  </h3>
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-brand-orange/20 text-brand-orange text-xs font-heading font-bold">
                  {totalCount} {totalCount === 1 ? 'Item' : 'Items'}
                </span>
              </div>

              <div className="p-4 max-h-[420px] overflow-y-auto space-y-3">
                {cartItems.length === 0 ? (
                  <div className="py-12 text-center space-y-3">
                    <div className="w-16 h-16 rounded-2xl bg-[#1F1F1F] border border-white/10 mx-auto flex items-center justify-center">
                      <Flame className="w-8 h-8 text-brand-orange" />
                    </div>
                    <p className="font-display text-lg text-white uppercase tracking-wide">
                      Your order bucket is empty
                    </p>
                    <p className="text-xs text-zinc-400 max-w-[220px] mx-auto">
                      Add something spicy from the menu to start your Hot Bites order!
                    </p>
                  </div>
                ) : (
                  cartItems.map((ci) => {
                    const unitPrice = Number(ci.unitPrice || ci.item?.price || 0);
                    const lineTotal = unitPrice * (ci.quantity || 1);
                    const dishName = ci.item?.name || ci.name || 'Hot Bites Dish';
                    const dishImage = ci.item?.image || ci.image || FALLBACK_FOOD_IMAGE;
                    const portionLabel = ci.selectedVariant?.label || ci.variant?.label;
                    const spiceLabel =
                      ci.customSpice ||
                      (ci.item?.spiceLevel !== 'None' ? ci.item?.spiceLevel : null);

                    return (
                      <div
                        key={ci.cartItemId}
                        className="p-3 rounded-xl bg-[#121212] border border-white/5 flex gap-3 items-start"
                      >
                        <FoodImage
                          src={dishImage}
                          alt={dishName}
                          className="w-14 h-14 rounded-lg object-cover shrink-0"
                        />

                        <div className="flex-1 min-w-0 space-y-1">
                          <div className="flex items-start justify-between gap-2">
                            <h4 className="font-display text-sm text-white uppercase tracking-wide truncate">
                              {dishName}
                            </h4>
                            <button
                              type="button"
                              onClick={() => removeFromCart(ci.cartItemId)}
                              className="text-zinc-500 hover:text-red-500 transition-colors shrink-0 cursor-pointer"
                              aria-label="Remove item"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          <div className="text-[11px] text-zinc-400 flex flex-wrap gap-1.5">
                            {portionLabel && <span>{portionLabel}</span>}
                            {spiceLabel && (
                              <span className="text-brand-yellow">
                                • {spiceLabel}
                              </span>
                            )}
                          </div>

                          <div className="flex items-center justify-between pt-1">
                            <div className="inline-flex items-center bg-[#1F1F1F] rounded-lg border border-white/10">
                              <button
                                type="button"
                                onClick={() =>
                                  updateQuantity(ci.cartItemId, ci.quantity - 1)
                                }
                                className="p-1.5 text-zinc-300 hover:text-white cursor-pointer"
                                aria-label="Decrease quantity"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="px-2 text-xs font-bold text-white">
                                {ci.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() =>
                                  updateQuantity(ci.cartItemId, ci.quantity + 1)
                                }
                                className="p-1.5 text-zinc-300 hover:text-white cursor-pointer"
                                aria-label="Increase quantity"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>

                            <span className="font-display text-base text-brand-orange">
                              Rs. {lineTotal.toLocaleString()}
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>

              {cartItems.length > 0 && (
                <div className="p-4 border-t border-white/10 bg-[#121212]">
                  <Link
                    to="/cart"
                    className="w-full py-3.5 px-4 rounded-xl bg-brand-orange hover:bg-brand-orangeHover text-white font-display text-base tracking-wider uppercase flex items-center justify-between shadow-ember transition-transform hover:scale-[1.01]"
                  >
                    <span>
                      {totalCount} {totalCount === 1 ? 'Item' : 'Items'} | Rs{' '}
                      {subtotal.toLocaleString()}
                    </span>
                    <span className="flex items-center gap-1">
                      <span>GO TO CART</span>
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </Link>
                </div>
              )}
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default Menu;
