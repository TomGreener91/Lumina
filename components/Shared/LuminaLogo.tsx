import React from 'react';

export const LuminaLogo = ({ className = "w-6 h-6" }: { className?: string }) => {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      {/* Sun rays - Sitting outside the scaled bulb */}
      <path d="M12 1v1.5" />
      <path d="m6 3 1.5 1.5" />
      <path d="m18 3-1.5 1.5" />
      <path d="M3 8.8h2.7" />
      <path d="M21 8.8h-2.7" />
      
      {/* Horizon Line at the bulb's neck */}
      <path d="M2 13.5h20" />
      
      {/* Scaled Lightbulb body */}
      <g transform="matrix(0.8 0 0 0.8 2.4 2.4)" strokeWidth="2.5">
        <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.9 1.2 1.5 1.5 2.5" />
        <path d="M9 18h6" />
        <path d="M10 22h4" />
      </g>
    </svg>
  );
};
