import React from 'react';
import { Flame } from 'lucide-react';

const Badge = ({
  children,
  variant = 'default',
  size = 'md',
  spiceLevel = null,
  className = '',
  icon: Icon = null,
}) => {
  const baseStyles = 'inline-flex items-center font-heading font-medium rounded-full tracking-wide select-none';

  const sizeStyles = {
    sm: 'text-[10px] px-2 py-0.5 gap-1',
    md: 'text-xs px-2.5 py-1 gap-1.5',
    lg: 'text-sm px-3.5 py-1.5 gap-2',
  };

  // Special handling for spice levels
  if (spiceLevel) {
    const spiceConfig = {
      None: {
        text: 'Non-Spicy',
        bg: 'bg-zinc-800/80 text-zinc-300 border-zinc-700/60',
        flames: 0,
      },
      Mild: {
        text: 'Mild Spice',
        bg: 'bg-amber-950/60 text-amber-300 border-amber-600/40',
        flames: 1,
      },
      Medium: {
        text: 'Medium Spice',
        bg: 'bg-orange-950/70 text-orange-400 border-orange-500/40',
        flames: 2,
      },
      Hot: {
        text: 'Hot & Spicy',
        bg: 'bg-red-950/70 text-red-400 border-red-500/50 shadow-sm shadow-red-900/30',
        flames: 3,
      },
      Fiery: {
        text: 'Extra Fiery 🔥',
        bg: 'bg-gradient-to-r from-red-600/30 to-orange-600/30 text-orange-200 border-orange-500/60 animate-pulse',
        flames: 4,
      },
    };

    const config = spiceConfig[spiceLevel] || spiceConfig.Mild;

    return (
      <span className={`${baseStyles} ${sizeStyles[size]} border ${config.bg} ${className}`}>
        <Flame className="w-3 h-3 text-brand-orange shrink-0 fill-brand-orange" />
        <span>{children || config.text}</span>
      </span>
    );
  }

  const variantStyles = {
    default: 'bg-brand-surface text-brand-gray border border-brand-border',
    popular: 'bg-amber-500/15 text-amber-300 border border-amber-400/40 font-semibold',
    accent: 'bg-brand-orange/15 text-brand-orange border border-brand-orange/40 font-semibold',
    category: 'bg-white/5 text-zinc-300 border border-white/10 hover:border-white/20',
    success: 'bg-emerald-950/60 text-emerald-400 border border-emerald-500/40',
    outline: 'bg-transparent text-brand-gray border border-brand-border',
  };

  return (
    <span className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[variant] || variantStyles.default} ${className}`}>
      {Icon && <Icon className="w-3 h-3 shrink-0" />}
      <span>{children}</span>
    </span>
  );
};

export default Badge;
