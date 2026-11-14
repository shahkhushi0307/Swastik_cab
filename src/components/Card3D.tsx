import React from 'react';

// Clean, accessible container without purple gradients, glowing orbs, or AI slop
export const Card3D: React.FC<{
  children: React.ReactNode;
  className?: string;
  depth?: number;
  glowColor?: string;
}> = ({ children, className = '' }) => {
  return (
    <div className={`relative ${className}`}>
      {children}
    </div>
  );
};
