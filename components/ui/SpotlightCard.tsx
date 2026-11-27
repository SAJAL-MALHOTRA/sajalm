'use client';

import React from 'react';

interface SpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  spotlightColor?: string;
  spotlightDarkColor?: string;
  radius?: number;
  tilt?: boolean;
}

/** Clean solid surface card without radial glow overlays or perspective wobble. */
export default function SpotlightCard({
  children,
  className = '',
  // Kept in signature for caller compatibility without visual radial wash clutter
  spotlightColor: _spotlightColor,
  spotlightDarkColor: _spotlightDarkColor,
  radius: _radius,
  tilt: _tilt,
  ...props
}: SpotlightCardProps) {
  return (
    <div
      className={`relative overflow-hidden transition-colors duration-200 ${className}`}
      {...props}
    >
      <div className="relative z-10 w-full h-full flex flex-col justify-between">
        {children}
      </div>
    </div>
  );
}
