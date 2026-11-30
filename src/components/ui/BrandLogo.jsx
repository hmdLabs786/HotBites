import React from 'react';

const BrandLogo = ({
  size = 'md',
  showTagline = true,
  variant = 'full',
  className = '',
  animated = true,
}) => {
  const sizeMap = {
    sm: { icon: 34, title: 'text-xl', tagline: 'text-[9px] tracking-[0.22em]' },
    md: { icon: 44, title: 'text-2xl', tagline: 'text-[10px] tracking-[0.26em]' },
    lg: { icon: 54, title: 'text-3xl', tagline: 'text-[11px] tracking-[0.28em]' },
    xl: { icon: 68, title: 'text-4xl', tagline: 'text-[13px] tracking-[0.3em]' },
  };

  const currentSize = sizeMap[size] || sizeMap.md;

  return (
    <div className={`flex items-center gap-3 select-none group ${className}`}>
      <div
        className="relative shrink-0 flex items-center justify-center transition-transform duration-300 group-hover:scale-105"
        style={{ width: currentSize.icon, height: currentSize.icon }}
      >
        <svg
          viewBox="0 0 100 100"
          className="w-full h-full drop-shadow-[0_0_16px_rgba(255,85,0,0.5)]"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="hb-flame" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#E63900" />
              <stop offset="45%" stopColor="#FF5500" />
              <stop offset="100%" stopColor="#FFB800" />
            </linearGradient>

            <linearGradient id="hb-bg" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1E1E1E" />
              <stop offset="100%" stopColor="#0E0E0E" />
            </linearGradient>

            <linearGradient id="hb-rim" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FF6B1A" />
              <stop offset="50%" stopColor="#FFB800" />
              <stop offset="100%" stopColor="#FF3700" />
            </linearGradient>

            <mask id="bite-mask">
              <rect width="100" height="100" fill="white" />
              <circle cx="82" cy="46" r="13" fill="black" />
            </mask>
          </defs>

          <rect
            x="4"
            y="4"
            width="92"
            height="92"
            rx="24"
            fill="url(#hb-bg)"
            stroke="url(#hb-rim)"
            strokeWidth="3"
          />

          <g mask="url(#bite-mask)">
            <path
              d="M50 14 C42 28 34 36 34 50 C34 68 44 78 50 82 C56 78 66 68 66 50 C66 36 58 28 50 14 Z"
              fill="url(#hb-flame)"
            />

            <path
              d="M24 38 L34 38 L34 50 L46 50 L46 38 L54 38 L54 74 L46 74 L46 58 L34 58 L34 74 L24 74 Z"
              fill="#FFFFFF"
            />

            <path
              d="M48 38 L68 38 C75 38 80 42 80 48 C80 52 77 55 72 56 C78 58 82 62 82 68 C82 74 76 78 68 78 L48 78 Z M58 46 L58 52 L66 52 C69 52 71 50 71 49 C71 47 69 46 66 46 Z M58 60 L58 70 L67 70 C70 70 72 68 72 65 C72 62 70 60 67 60 Z"
              fill="#FFFFFF"
            />
          </g>

          <circle
            cx="82"
            cy="46"
            r="12"
            fill="none"
            stroke="#FFB800"
            strokeWidth="2.5"
            strokeDasharray="4 3"
          />

          <path
            d="M18 28 L28 20"
            stroke="#FFB800"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <path
            d="M14 40 L22 34"
            stroke="#FF5500"
            strokeWidth="2.5"
            strokeLinecap="round"
          />

          <path
            d="M50 32 C48 38 42 44 42 54 C42 62 46 66 50 68 C54 66 58 62 58 54 C58 44 52 38 50 32 Z"
            fill="#FFB800"
            opacity="0.9"
          />
        </svg>

        {animated && (
          <div className="absolute inset-0 rounded-2xl bg-brand-orange/20 blur-md pointer-events-none -z-10 group-hover:bg-brand-orange/40 transition-colors" />
        )}
      </div>

      {variant === 'full' && (
        <div className="flex flex-col leading-none">
          <div className="flex items-center font-display tracking-tight">
            <span className={`text-white font-extrabold ${currentSize.title} tracking-normal`}>
              HOT
            </span>
            <span className={`ml-1.5 text-ember-gradient font-black ${currentSize.title} tracking-tight`}>
              BITES
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-brand-yellow ml-1 animate-pulse" />
          </div>
          {showTagline && (
            <span
              className={`font-heading font-extrabold uppercase text-brand-orange mt-0.5 ${currentSize.tagline} group-hover:text-brand-yellow transition-colors`}
            >
              Spice Up Your Bites
            </span>
          )}
        </div>
      )}
    </div>
  );
};

export default BrandLogo;
