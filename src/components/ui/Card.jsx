import React from 'react';
import { Link } from 'react-router-dom';

const Card = ({
  children,
  className = '',
  hoverEffect = true,
  to = null,
  onClick = null,
  ...props
}) => {
  const baseClasses = `
    relative rounded-2xl overflow-hidden
    bg-gradient-to-b from-[#1c1c1c] to-[#121212]
    border border-white/10
    transition-all duration-300
    ${hoverEffect ? 'hover:border-brand-orange/50 hover:shadow-ember hover:-translate-y-1' : ''}
    ${to || onClick ? 'cursor-pointer' : ''}
    ${className}
  `.trim();

  if (to) {
    return (
      <Link to={to} className={baseClasses} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <div className={baseClasses} onClick={onClick} {...props}>
      {children}
    </div>
  );
};

export default Card;
