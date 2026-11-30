import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ShoppingBag, X, ArrowRight, Flame } from 'lucide-react';
import FoodImage from './FoodImage';

const Toast = ({ toast, onClose }) => {
  if (!toast || !toast.show) return null;

  const { item, quantity, selectedVariant, selectedAddOns, customSpice, specialInstructions, unitPrice } = toast;

  // Auto-dismiss after 4.5 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 4500);
    return () => clearTimeout(timer);
  }, [toast, onClose]);

  const portionLabel = selectedVariant?.label || null;
  const spiceLabel = customSpice || (item?.spiceLevel !== 'None' ? item?.spiceLevel : null);

  return (
    <div
      role="alert"
      className="fixed bottom-20 sm:bottom-6 right-4 sm:right-6 z-50 max-w-sm sm:max-w-md w-full animate-slideUp"
    >
      <div className="relative rounded-2xl bg-[#181818]/95 border-2 border-brand-orange/60 shadow-ember-lg backdrop-blur-xl p-4 text-white overflow-hidden">
        {/* Top Accent Gradient Bar */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-ember-gradient" />

        <div className="flex items-start gap-3">
          {/* Item Thumbnail */}
          <div className="w-14 h-14 rounded-xl overflow-hidden shrink-0 border border-white/10 relative">
            {item?.image ? (
              <FoodImage src={item.image} alt={item.name} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full bg-brand-surface flex items-center justify-center">
                <Flame className="w-6 h-6 text-brand-orange" />
              </div>
            )}
            <div className="absolute top-0 right-0 bg-brand-orange text-white text-[10px] font-bold px-1 rounded-bl">
              ×{quantity}
            </div>
          </div>

          {/* Details */}
          <div className="flex-grow space-y-1 min-w-0">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 text-emerald-400 text-xs font-heading font-semibold">
                <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                <span>Added to Basket!</span>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="text-zinc-400 hover:text-white p-1 rounded-lg transition-colors"
                aria-label="Close notification"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <h4 className="font-heading font-bold text-sm text-white truncate">
              {item?.name}
            </h4>

            {/* Customization pills */}
            <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-zinc-300">
              {portionLabel && (
                <span className="px-2 py-0.5 rounded-md bg-white/10 text-zinc-200">
                  {portionLabel}
                </span>
              )}
              {spiceLabel && (
                <span className="px-2 py-0.5 rounded-md bg-orange-950/60 border border-orange-500/40 text-orange-300 flex items-center gap-1">
                  <Flame className="w-2.5 h-2.5 text-brand-orange fill-brand-orange" />
                  <span>{spiceLabel}</span>
                </span>
              )}
              {selectedAddOns?.length > 0 && (
                <span className="px-2 py-0.5 rounded-md bg-white/10 text-zinc-300">
                  +{selectedAddOns.length} Add-on{selectedAddOns.length > 1 ? 's' : ''}
                </span>
              )}
            </div>

            {/* Price and CTA */}
            <div className="pt-2 flex items-center justify-between">
              <div className="text-xs font-bold text-brand-orange font-heading">
                Rs. {(unitPrice * quantity).toLocaleString()}
              </div>

              <Link
                to="/cart"
                onClick={onClose}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-ember-gradient hover:bg-ember-gradient-hover text-white text-xs font-heading font-semibold shadow-ember transition-all"
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>View Cart</span>
                <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Toast;
