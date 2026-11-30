import React, { useState, useMemo, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Flame, Clock, Star, Plus, Minus, ShoppingBag, Check, ShieldCheck, Sparkles, MessageSquare, PlusCircle } from 'lucide-react';
import { getItemById, MENU_ITEMS, getSideRecommendations } from '../data/menuData';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import FoodImage from '../components/ui/FoodImage';
import { useCart } from '../context/CartContext';
import usePageTitle from '../utils/usePageTitle';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const item = useMemo(() => getItemById(id), [id]);

  usePageTitle(
    item ? `${item.name} — Order Online | Hot Bites Karachi` : 'Dish Not Found',
    item ? item.description : null
  );

  // Portion / Variant state
  const [selectedVariant, setSelectedVariant] = useState(null);

  // Custom spice level override state
  const [customSpice, setCustomSpice] = useState('Hot');

  // Selected add-ons array state
  const [selectedAddOns, setSelectedAddOns] = useState([]);

  // Special kitchen instructions state
  const [specialInstructions, setSpecialInstructions] = useState('');

  // Quantity state
  const [quantity, setQuantity] = useState(1);

  // Local feedback state
  const [addedSuccess, setAddedSuccess] = useState(false);
  const [sideAddedId, setSideAddedId] = useState(null);

  // Initialize and reset states when product changes
  useEffect(() => {
    if (item) {
      if (item.variants && item.variants.length > 0) {
        setSelectedVariant(item.variants[0]);
      } else {
        setSelectedVariant(null);
      }

      setCustomSpice(item.spiceLevel !== 'None' ? item.spiceLevel : 'Mild');
      setSelectedAddOns([]);
      setSpecialInstructions('');
      setQuantity(1);
      setAddedSuccess(false);
    }
  }, [id, item]);

  if (!item) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-24 text-center space-y-5">
        <div className="w-16 h-16 rounded-2xl bg-brand-surface mx-auto flex items-center justify-center text-zinc-500">
          <Flame className="w-8 h-8 text-brand-orange" />
        </div>
        <h2 className="font-heading font-bold text-2xl text-white">Dish Not Found</h2>
        <p className="text-zinc-400 text-sm">
          The dish you are looking for is either no longer available or the link is outdated.
        </p>
        <Button to="/menu" variant="primary">
          Back to Menu Catalog
        </Button>
      </div>
    );
  }

  // Toggle add-on
  const handleToggleAddOn = (addOn) => {
    setSelectedAddOns((prev) => {
      const exists = prev.find((a) => a.id === addOn.id);
      if (exists) {
        return prev.filter((a) => a.id !== addOn.id);
      } else {
        return [...prev, addOn];
      }
    });
  };

  // Pricing calculations
  const variantOffset = selectedVariant ? (selectedVariant.priceOffset || 0) : 0;
  const addOnsTotal = selectedAddOns.reduce((sum, a) => sum + (a.price || 0), 0);
  const singleUnitPrice = item.price + variantOffset + addOnsTotal;
  const grandTotalPrice = singleUnitPrice * quantity;

  // Add customized item to cart
  const handleAddToCart = () => {
    addToCart(
      item,
      quantity,
      selectedVariant,
      selectedAddOns,
      item.category !== 'Cold Drinks' ? customSpice : 'None',
      specialInstructions
    );
    setAddedSuccess(true);
    setTimeout(() => setAddedSuccess(false), 2500);
  };

  // Quick 1-click add for sides & drinks
  const handleAddSide = (sideItem) => {
    addToCart(sideItem, 1, sideItem.variants?.[0] || null, [], sideItem.spiceLevel, '');
    setSideAddedId(sideItem.id);
    setTimeout(() => setSideAddedId(null), 1800);
  };

  // Recommended sides (filter out current item if it's already a side)
  const recommendedSides = getSideRecommendations(item.categoryId).filter((s) => s.id !== item.id).slice(0, 4);

  const spiceOptions = [
    { level: 'Mild', label: 'Mild', description: 'Gentle warmth', flameCount: 1 },
    { level: 'Medium', label: 'Medium', description: 'Karachi standard', flameCount: 2 },
    { level: 'Hot', label: 'Hot & Spicy', description: 'Bold desi heat', flameCount: 3 },
    { level: 'Fiery', label: 'Extra Fiery 🔥', description: 'Hot Bites signature fire', flameCount: 4 },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      {/* Back button */}
      <div>
        <Link
          to="/menu"
          className="inline-flex items-center gap-2 text-xs font-semibold text-zinc-400 hover:text-brand-orange transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Menu Catalog</span>
        </Link>
      </div>

      {/* FLAGSHIP TWO-COLUMN PRODUCT SHOWCASE */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* ================= LEFT COLUMN: LARGE FOOD IMAGE ================= */}
        <div className="lg:col-span-6 space-y-4 lg:sticky lg:top-28">
          {/* Main Visual Showcase Container with glowing ember border */}
          <div className="relative rounded-3xl overflow-hidden border-2 border-brand-orange/40 bg-[#161616] shadow-ember-lg group">
            <FoodImage
              src={item.image}
              alt={item.name}
              className="w-full h-80 sm:h-[440px] object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/30 pointer-events-none" />

            {/* Top Badges */}
            <div className="absolute top-4 left-4 flex flex-wrap gap-2 pointer-events-none">
              <Badge variant="category" size="md">
                {item.category}
              </Badge>
              {item.prepTime && (
                <span className="inline-flex items-center gap-1 text-xs font-semibold px-3 py-1 rounded-full bg-black/70 backdrop-blur-md text-zinc-200 border border-white/10">
                  <Clock className="w-3.5 h-3.5 text-brand-yellow" />
                  <span>{item.prepTime}</span>
                </span>
              )}
            </div>

            {/* Special Deal / Bestseller Badge */}
            <div className="absolute top-4 right-4 pointer-events-none">
              {item.isDeal ? (
                <span className="px-3 py-1 rounded-full bg-gradient-to-r from-red-600 to-amber-500 text-white font-heading font-black text-xs shadow-ember">
                  {item.dealBadge || 'HOT DEAL'}
                </span>
              ) : item.isPopular ? (
                <Badge variant="popular" size="md">
                  Karachi Bestseller
                </Badge>
              ) : null}
            </div>

            {/* Bottom Floating Info Pill */}
            <div className="absolute bottom-4 left-4 right-4 p-3.5 rounded-2xl bg-brand-surface/90 backdrop-blur-md border border-white/10 flex items-center justify-between text-xs">
              <div className="flex items-center gap-1.5 text-amber-400">
                <Star className="w-4 h-4 fill-amber-400" />
                <span className="font-bold">{item.rating || 4.9}</span>
                <span className="text-zinc-400">({item.reviewsCount || 150}+ Karachi reviews)</span>
              </div>
              <div className="text-zinc-300 font-medium">
                📍 Nazimabad No. 5 Kitchen
              </div>
            </div>
          </div>

          {/* Quick value trust badges */}
          <div className="grid grid-cols-3 gap-3 text-center text-xs text-zinc-400">
            <div className="p-3 rounded-2xl bg-brand-surface/60 border border-white/5">
              <span className="block text-zinc-500 text-[10px] uppercase">Service</span>
              <strong className="text-white font-medium">Hot & Fresh</strong>
            </div>
            <div className="p-3 rounded-2xl bg-brand-surface/60 border border-white/5">
              <span className="block text-zinc-500 text-[10px] uppercase">Packaging</span>
              <strong className="text-white font-medium">Thermal Sealed</strong>
            </div>
            <div className="p-3 rounded-2xl bg-brand-surface/60 border border-white/5">
              <span className="block text-zinc-500 text-[10px] uppercase">Purity</span>
              <strong className="text-emerald-400 font-medium">100% Halal</strong>
            </div>
          </div>
        </div>

        {/* ================= RIGHT COLUMN: DETAILS & CUSTOMIZATIONS ================= */}
        <div className="lg:col-span-6 space-y-6">
          {/* Header & Dynamic Pricing */}
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              {item.spiceLevel !== 'None' && (
                <Badge spiceLevel={item.spiceLevel} size="sm" />
              )}
              {item.isDeal && (
                <span className="text-xs font-bold text-amber-400 bg-amber-400/10 px-2 py-0.5 rounded border border-amber-400/30">
                  {item.discountText || 'Special Offer'}
                </span>
              )}
            </div>

            <h1 className="font-heading font-black text-2xl sm:text-4xl text-white tracking-tight">
              {item.name}
            </h1>

            {/* Dynamic Live Price Display */}
            <div className="flex items-baseline gap-3 pt-1">
              <span className="font-heading font-black text-3xl sm:text-4xl text-brand-orange">
                Rs. {singleUnitPrice.toLocaleString()}
              </span>

              {item.originalPrice && (
                <span className="text-base text-zinc-500 line-through">
                  Rs. {item.originalPrice}
                </span>
              )}

              {variantOffset > 0 && (
                <span className="text-xs text-zinc-400">
                  (Base: Rs. {item.price} + Portion: Rs. {variantOffset})
                </span>
              )}
            </div>
          </div>

          {/* Description */}
          <p className="text-sm text-zinc-300 leading-relaxed border-y border-white/10 py-4">
            {item.description}
          </p>

          {/* ================= 1. PORTION / SIZE SELECTOR ================= */}
          {item.variants && item.variants.length > 0 && (
            <div className="space-y-2.5">
              <label className="block text-xs font-heading font-bold uppercase tracking-wider text-zinc-400">
                1. Select Portion / Size:
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {item.variants.map((variant) => {
                  const isSelected = selectedVariant?.id === variant.id;
                  return (
                    <button
                      key={variant.id}
                      type="button"
                      onClick={() => setSelectedVariant(variant)}
                      className={`
                        p-3.5 rounded-xl text-left border text-xs font-semibold transition-all duration-200 flex items-center justify-between
                        ${isSelected
                          ? 'border-brand-orange bg-brand-orange/15 text-white shadow-ember ring-1 ring-brand-orange'
                          : 'border-white/10 bg-brand-surface text-zinc-300 hover:border-white/20'
                        }
                      `}
                    >
                      <div>
                        <div className="text-white font-bold">{variant.label}</div>
                        {variant.priceOffset > 0 && (
                          <div className="text-[11px] text-brand-yellow font-medium mt-0.5">
                            +Rs. {variant.priceOffset}
                          </div>
                        )}
                      </div>
                      {isSelected && <Check className="w-4 h-4 text-brand-orange shrink-0" />}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* ================= 2. SPICE LEVEL CUSTOMIZER ================= */}
          {item.category !== 'Cold Drinks' && item.category !== 'Sides & Extras' && (
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <label className="text-xs font-heading font-bold uppercase tracking-wider text-zinc-400">
                  2. Choose Your Desired Spice Level:
                </label>
                <span className="text-xs text-brand-orange font-bold">
                  Selected: {customSpice}
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {spiceOptions.map((opt) => {
                  const isCurrent = customSpice === opt.level;
                  return (
                    <button
                      key={opt.level}
                      type="button"
                      onClick={() => setCustomSpice(opt.level)}
                      className={`
                        p-2.5 rounded-xl border text-center transition-all duration-200 flex flex-col items-center justify-center gap-1
                        ${isCurrent
                          ? 'border-brand-orange bg-gradient-to-b from-orange-950/80 to-brand-surface text-white shadow-ember ring-1 ring-brand-orange'
                          : 'border-white/10 bg-brand-surface text-zinc-300 hover:border-white/20'
                        }
                      `}
                    >
                      <div className="flex items-center gap-0.5 text-brand-orange">
                        {Array.from({ length: opt.flameCount }).map((_, idx) => (
                          <Flame key={idx} className="w-3 h-3 fill-brand-orange" />
                        ))}
                      </div>
                      <span className="text-xs font-bold">{opt.label}</span>
                      <span className="text-[10px] text-zinc-400">{opt.description}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* ================= 3. OPTIONAL ADD-ONS CHECKBOXES ================= */}
          {item.addOns && item.addOns.length > 0 && (
            <div className="space-y-2.5">
              <label className="block text-xs font-heading font-bold uppercase tracking-wider text-zinc-400">
                3. Add-Ons & Extras:
              </label>
              <div className="space-y-2">
                {item.addOns.map((addOn) => {
                  const isChecked = selectedAddOns.some((a) => a.id === addOn.id);
                  return (
                    <div
                      key={addOn.id}
                      onClick={() => handleToggleAddOn(addOn)}
                      className={`
                        p-3 rounded-xl border text-xs font-medium cursor-pointer transition-all duration-200 flex items-center justify-between
                        ${isChecked
                          ? 'border-brand-yellow/60 bg-brand-yellow/10 text-white shadow-sm'
                          : 'border-white/10 bg-brand-surface text-zinc-300 hover:border-white/20'
                        }
                      `}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-4 h-4 rounded flex items-center justify-center border transition-colors ${
                            isChecked
                              ? 'bg-brand-yellow border-brand-yellow text-black'
                              : 'border-zinc-500'
                          }`}
                        >
                          {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                        </div>
                        <span className="font-semibold text-white">{addOn.label}</span>
                      </div>
                      <span className="font-heading font-bold text-brand-yellow">
                        +Rs. {addOn.price}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* ================= 4. SPECIAL KITCHEN INSTRUCTIONS ================= */}
          <div className="space-y-2">
            <label className="block text-xs font-heading font-bold uppercase tracking-wider text-zinc-400">
              4. Special Kitchen Instructions (Optional):
            </label>
            <input
              type="text"
              placeholder="e.g. Less oil, extra chat masala, crispy skin, serve very hot..."
              value={specialInstructions}
              onChange={(e) => setSpecialInstructions(e.target.value)}
              maxLength={120}
              className="w-full px-3.5 py-2.5 rounded-xl bg-brand-surface text-white placeholder-zinc-500 text-xs border border-brand-border focus:outline-none focus:border-brand-orange focus:ring-1 focus:ring-brand-orange transition-colors"
            />
            <div className="flex justify-between text-[11px] text-zinc-500 px-1">
              <span>Chef will prepare your order strictly as requested</span>
              <span>{specialInstructions.length}/120</span>
            </div>
          </div>

          {/* ================= 5. QUANTITY & PROMINENT ADD TO ORDER BUTTON ================= */}
          <div className="pt-4 border-t border-white/10 space-y-4">
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              {/* Quantity Stepper */}
              <div className="flex items-center justify-between border border-white/10 bg-brand-surface rounded-xl p-1 sm:w-36">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="w-10 h-10 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center text-white disabled:opacity-40 transition-colors"
                  disabled={quantity <= 1}
                  aria-label="Decrease quantity"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="font-heading font-bold text-base px-3 text-white">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  className="w-10 h-10 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center text-white transition-colors"
                  aria-label="Increase quantity"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              {/* Add to Order Button */}
              <Button
                variant="primary"
                size="lg"
                className="flex-grow text-base"
                icon={addedSuccess ? Check : ShoppingBag}
                onClick={handleAddToCart}
              >
                {addedSuccess
                  ? 'Added to Order! ✓'
                  : `Add to Order — Rs. ${grandTotalPrice.toLocaleString()}`
                }
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* ================= FREQUENTLY ORDERED WITH / COMPLETE YOUR MEAL ================= */}
      {recommendedSides.length > 0 && (
        <section className="pt-12 border-t border-white/10 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <div className="flex items-center gap-1.5 text-brand-orange text-xs font-heading font-bold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Frequently Ordered Together</span>
              </div>
              <h3 className="font-heading font-bold text-xl sm:text-2xl text-white mt-1">
                Complete Your Meal
              </h3>
            </div>
            <p className="text-xs text-zinc-400">
              Pairs flawlessly with fresh Naans, cold drinks & cooling raitas
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {recommendedSides.map((side) => (
              <div
                key={side.id}
                className="p-3.5 rounded-2xl bg-brand-surface/70 border border-white/10 hover:border-brand-orange/40 transition-all duration-200 flex flex-col justify-between space-y-3 group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0 border border-white/10 relative">
                    <FoodImage
                      src={side.image}
                      alt={side.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    />
                  </div>
                  <div className="space-y-0.5 overflow-hidden">
                    <h4 className="font-heading font-bold text-xs sm:text-sm text-white truncate">
                      {side.name}
                    </h4>
                    <span className="text-[10px] text-zinc-400 block truncate">
                      {side.category}
                    </span>
                    <span className="font-heading font-bold text-xs text-brand-orange block">
                      Rs. {side.price.toLocaleString()}
                    </span>
                  </div>
                </div>

                <Button
                  variant={sideAddedId === side.id ? 'secondary' : 'outline'}
                  size="sm"
                  fullWidth
                  icon={sideAddedId === side.id ? Check : Plus}
                  onClick={() => handleAddSide(side)}
                  className="text-xs py-1.5"
                >
                  {sideAddedId === side.id ? 'Added' : `1-Click Add (+Rs. ${side.price})`}
                </Button>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default ProductDetail;
