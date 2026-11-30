import React, { useState } from 'react';
import { FALLBACK_FOOD_IMAGE } from '../../data/menuData';

const FoodImage = ({
  src,
  alt = 'Hot Bites Food',
  className = '',
  fallbackSrc = FALLBACK_FOOD_IMAGE,
  loading = 'lazy',
  ...props
}) => {
  const [imgSrc, setImgSrc] = useState(src || fallbackSrc);
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  // Sync if src prop changes
  React.useEffect(() => {
    setImgSrc(src || fallbackSrc);
    setHasError(false);
    setIsLoaded(false);
  }, [src, fallbackSrc]);

  const handleError = () => {
    if (!hasError) {
      setHasError(true);
      setImgSrc(fallbackSrc);
    }
  };

  return (
    <div className={`relative overflow-hidden bg-brand-surface ${className}`}>
      {!isLoaded && (
        <div className="absolute inset-0 bg-brand-surface animate-pulse" />
      )}
      <img
        src={imgSrc}
        alt={alt}
        loading={loading}
        onLoad={() => setIsLoaded(true)}
        onError={handleError}
        className={`w-full h-full object-cover transition-opacity duration-300 ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        } ${className}`}
        {...props}
      />
    </div>
  );
};

export default FoodImage;
