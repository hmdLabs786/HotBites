import React, { useState, useMemo } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Flame, Clock, Star, Plus, Minus, ShoppingBag, Check, ShieldCheck, Share2 } from 'lucide-react';
import { getItemById, MENU_ITEMS } from '../data/menuData';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import { useCart } from '../context/CartContext';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const item = useMemo(() => getItemById(id), [id]);

  // Selected variant state
  const [selectedVariant, setSelectedVariant] = useState(() => {
    return item?.variants && item.variants.length > 0 ? item.variants[0] : null;
  });

  // Selected add-ons array state
  const [selectedAddOns, setSelectedAddOns] = useState([]);

  // Quantity state
  const [quantity, setQuantity] = useState(1);

  // Success alert feedback state
  const [addedSuccess, setAddedSuccess] = useState(false);

  // Update selected variant if product changes
  React.useEffect(() => {
    if (item?.variants && item.variants.length > 0) {
      setSelectedVariant(item.variants[0]);
    } else {
      setSelectedVariant(null);
    }
    setSelectedAddOns([]);
    setQuantity(1);
    setAddedSuccess(false);
  }, [id, item]);

  if (!item) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-24 text-center space-y-4">
        <div className="w-16 h-16 rounded-2xl bg-brand-surface mx-auto flex items-center justify-center text-zinc-500">
          <Flame className="w-8 h-8 text-brand-orange" />
        </div>
        <h2 className="font-heading font-bold text-2xl text-white">Item Not Found</h2>
        <p className="text-zinc-400 text-sm">
          The dish you are looking for does not exist or may have been updated.
        </p>
        <Button to="/menu" variant="primary">
          Back to Menu
        </Button>
      </div>
    );
  }

  // Toggle add-on selection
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

  // Calculate unit price and total price
  const variantOffset = selectedVariant ? (selectedVariant.priceOffset || 0) : 0;
  const addOnsTotal = selectedAddOns.reduce((sum, a) => sum + (a.price || 0), 0);
  const singleUnitPrice = item.price + variantOffset + addOnsTotal;
  const grandTotalPrice = singleUnitPrice * quantity;

  // Add to cart handler
  const handleAddToCart = () => {
    addToCart(item, quantity, selectedVariant, selectedAddOns);
    setAddedSuccess(true);
    setTimeout(() => setAddedSuccess(false), 2500);
  };

  // Related category items
  const relatedItems = MENU_ITEMS.filter(
    (other) => other.categoryId === item.categoryId && other.id !== item.id
  ).slice(0, 3);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      {/* Back button */}
      <div>
        <Link
          to="/menu"
          className="inline-flex items-center gap-2 text-xs font-semibold text-zinc-400 hover:text-brand-orange transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Menu</span>
        </Link>
      </div>

      {/* Main Product Showcase Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left Column: Product Image */}
        <div className="lg:col-span-6 space-y-4">
          <div className="relative rounded-3xl overflow-hidden border border-white/10 bg-[#161616] shadow-2xl">
            <img
              src={item.image}
              alt={item.name}
              className="w-full h-80 sm:h-[420px] object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />

            {/* Badges Overlay */}
            <div className="absolute top-4 left-4 flex flex-wrap gap-2">
              <Badge variant="category" size="md">
                {item.category}
              </Badge>
              {item.spiceLevel !== 'None' && (
                <Badge spiceLevel={item.spiceLevel} size="md" />
              )}
            </div>

            {item.isPopular && (
              <div className="absolute top-4 right-4">
                <Badge variant="popular" size="md">
                  Karachi Bestseller
                </Badge>
              </div>
            )}
          </div>

          {/* Quick info badges below image */}
          <div className="grid grid-cols-3 gap-3 text-center text-xs text-zinc-400">
            <div className="p-3 rounded-xl bg-brand-surface border border-white/5">
              <span className="block text-zinc-500 text-[10px] uppercase">Prep Time</span>
              <strong className="text-white font-medium">{item.prepTime || '20 mins'}</strong>
            </div>
            <div className="p-3 rounded-xl bg-brand-surface border border-white/5">
              <span className="block text-zinc-500 text-[10px] uppercase">Location</span>
              <strong className="text-white font-medium">Nazimabad No. 5</strong>
            </div>
            <div className="p-3 rounded-xl bg-brand-surface border border-white/5">
              <span className="block text-zinc-500 text-[10px] uppercase">Category</span>
              <strong className="text-white font-medium">{item.category}</strong>
            </div>
          </div>
        </div>

        {/* Right Column: Details & Customizations */}
        <div className="lg:col-span-6 space-y-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-amber-400 text-xs">
              <Star className="w-4 h-4 fill-amber-400" />
              <span className="font-bold">{item.rating || 4.8}</span>
              <span className="text-zinc-500">({item.reviewsCount || 100}+ verified orders)</span>
            </div>

            <h1 className="font-heading font-black text-2xl sm:text-4xl text-white">
              {item.name}
            </h1>

            <div className="flex items-baseline gap-2 pt-1">
              <span className="font-heading font-black text-3xl text-brand-orange">
                Rs. {singleUnitPrice.toLocaleString()}
              </span>
              {variantOffset > 0 && (
                <span className="text-xs text-zinc-400">
                  (Base: Rs. {item.price})
                </span>
              )}
            </div>
          </div>

          <p className="text-sm text-zinc-300 leading-relaxed border-y border-white/10 py-4">
            {item.description}
          </p>

          {/* Portion / Variant Selector */}
          {item.variants && item.variants.length > 0 && (
            <div className="space-y-2.5">
              <label className="block text-xs font-heading font-bold uppercase tracking-wider text-zinc-400">
                Select Portion / Variant:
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
                        p-3 rounded-xl text-left border text-xs font-semibold transition-all duration-200 flex items-center justify-between
                        ${isSelected
                          ? 'border-brand-orange bg-brand-orange/15 text-white shadow-ember'
                          : 'border-white/10 bg-brand-surface text-zinc-300 hover:border-white/20'
                        }
                      `}
                    >
                      <span>{variant.label}</span>
                      {isSelected && <Check className="w-4 h-4 text-brand-orange shrink-0" />}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Add-ons Checkboxes */}
          {item.addOns && item.addOns.length > 0 && (
            <div className="space-y-2.5">
              <label className="block text-xs font-heading font-bold uppercase tracking-wider text-zinc-400">
                Recommended Add-ons & Sides:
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
                          ? 'border-brand-yellow/60 bg-brand-yellow/10 text-white'
                          : 'border-white/10 bg-brand-surface text-zinc-300 hover:border-white/20'
                        }
                      `}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-4 h-4 rounded flex items-center justify-center border ${
                            isChecked
                              ? 'bg-brand-yellow border-brand-yellow text-black'
                              : 'border-zinc-500'
                          }`}
                        >
                          {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                        </div>
                        <span>{addOn.label}</span>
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

          {/* Quantity & Add to Cart Controls */}
          <div className="pt-4 border-t border-white/10 space-y-4">
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              {/* Quantity Counter */}
              <div className="flex items-center justify-between border border-white/10 bg-brand-surface rounded-xl p-1.5 sm:w-36">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="w-9 h-9 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center text-white disabled:opacity-40"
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
                  className="w-9 h-9 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center text-white"
                  aria-label="Increase quantity"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              {/* Add To Cart Button */}
              <Button
                variant="primary"
                size="lg"
                className="flex-grow text-base"
                icon={addedSuccess ? Check : ShoppingBag}
                onClick={handleAddToCart}
              >
                {addedSuccess ? 'Added to Cart! ✓' : `Add to Cart • Rs. ${grandTotalPrice.toLocaleString()}`}
              </Button>
            </div>

            {/* Quick Success Toast / Notice */}
            {addedSuccess && (
              <div className="p-3 rounded-xl bg-emerald-950/80 border border-emerald-500/50 text-emerald-300 text-xs flex items-center justify-between animate-fadeIn">
                <span>Item successfully added to your cart!</span>
                <Link to="/cart" className="underline font-bold hover:text-white">
                  View Cart →
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Related Category Recommendations */}
      {relatedItems.length > 0 && (
        <div className="pt-12 border-t border-white/10 space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="font-heading font-bold text-xl sm:text-2xl text-white">
              You Might Also Crave
            </h3>
            <Link to={`/menu?category=${item.categoryId}`} className="text-xs text-brand-orange hover:underline font-semibold">
              View All {item.category} →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {relatedItems.map((rel) => (
              <Card key={rel.id} to={`/product/${rel.id}`} className="p-4 flex gap-4 items-center">
                <img
                  src={rel.image}
                  alt={rel.name}
                  className="w-20 h-20 rounded-xl object-cover shrink-0"
                />
                <div className="space-y-1 overflow-hidden">
                  <h4 className="font-heading font-bold text-sm text-white truncate hover:text-brand-orange transition-colors">
                    {rel.name}
                  </h4>
                  <p className="text-xs text-brand-orange font-bold">
                    Rs. {rel.price.toLocaleString()}
                  </p>
                  <span className="text-[11px] text-zinc-400 block truncate">
                    {rel.category}
                  </span>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetail;
