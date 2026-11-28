import React from 'react';

interface PixelIconProps {
  name: string;
  size?: number;
  filled?: boolean;
  className?: string;
}

/**
 * Renders a crisp Google Material Symbols Sharp icon aligned inline with pixel UI text.
 */
export const PixelIcon: React.FC<PixelIconProps> = ({
  name,
  size = 18,
  filled = false,
  className = '',
}) => {
  return (
    <span
      className={`material-symbols-sharp pixel-icon ${filled ? 'pixel-icon-filled' : ''} ${className}`}
      style={{ fontSize: `${size}px` }}
      aria-hidden="true"
    >
      {name}
    </span>
  );
};
