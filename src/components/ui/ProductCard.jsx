import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, Plus, Check } from 'lucide-react';
import FoodImage from './FoodImage';

const ProductCard = ({ item, onQuickAdd, isAdded = false }) => {
  const [isFav, setIsFav] = useState(false);

  const handleFav = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsFav((prev) => !prev);
  };

  return (
    <div className="group flex flex-col justify-between rounded-2xl bg-[#1C1816] border border-white/10 hover:border-brand-orange/70 hover:shadow-qsr-pop transition-all duration-300 p-4">
      <div className="flex items-start justify-between gap-2 mb-3">
        <Link
          to={`/product/${item.id}`}
          className="font-display text-lg sm:text-xl text-white hover:text-brand-orange transition-colors uppercase tracking-wide leading-tight line-clamp-1"
        >
          {item.name}
        </Link>

        <button
          type="button"
          onClick={handleFav}
          aria-label="Favorite"
          className="text-zinc-400 hover:text-brand-yellow transition-colors shrink-0 cursor-pointer"
        >
          <Star
            className={`w-5 h-5 transition-colors ${
              isFav ? 'fill-brand-yellow text-brand-yellow' : ''
            }`}
          />
        </button>
      </div>

      <Link
        to={`/product/${item.id}`}
        className="relative rounded-xl overflow-hidden bg-[#12100E] h-44 block mb-4"
      >
        <FoodImage
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {item.isDeal && (
          <span className="absolute top-2 left-2 px-2 py-0.5 rounded bg-brand-orange text-black font-display text-[11px] tracking-wider uppercase">
            {item.dealBadge || 'HOT DEAL'}
          </span>
        )}
      </Link>

      <motion.button
        whileTap={{ scale: 0.96 }}
        type="button"
        onClick={(e) => onQuickAdd(e, item)}
        className={`w-full py-2.5 px-3.5 rounded-xl font-display text-sm tracking-wider uppercase flex items-center justify-between transition-all duration-200 cursor-pointer ${
          isAdded
            ? 'bg-emerald-600 text-white'
            : 'bg-brand-orange hover:bg-brand-orangeHover text-white shadow-ember'
        }`}
      >
        <span>RS {item.price.toLocaleString()}</span>
        <span className="h-4 w-px bg-white/30" />
        <span className="flex items-center gap-1">
          {isAdded ? (
            <>
              <Check className="w-4 h-4" />
              <span>ADDED</span>
            </>
          ) : (
            <>
              <Plus className="w-4 h-4" />
              <span>ADD</span>
            </>
          )}
        </span>
      </motion.button>
    </div>
  );
};

export default ProductCard;
