import React from 'react';

/** original map-pin style icon (teardrop + hole) */
export const Pin: React.FC<{size?: number}> = ({size = 200}) => (
  <svg width={size} height={size * 1.3} viewBox="0 0 100 130">
    <defs>
      <linearGradient id="pg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#FF6A55" />
        <stop offset="1" stopColor="#E0301E" />
      </linearGradient>
    </defs>
    <ellipse cx="50" cy="122" rx="24" ry="6" fill="#0006" />
    <path d="M50 4C26 4 8 22 8 46c0 30 42 76 42 76s42-46 42-76C92 22 74 4 50 4z" fill="url(#pg)" />
    <circle cx="50" cy="46" r="17" fill="#fff" />
  </svg>
);

/** original sparkle icon: soft multi-point burst */
export const Sparkle: React.FC<{size?: number; color?: string}> = ({size = 200, color = '#E8845C'}) => {
  const rays = Array.from({length: 8}).map((_, i) => {
    const a = (i / 8) * Math.PI * 2;
    const long = i % 2 === 0;
    const r = long ? 46 : 34;
    const x = 50 + Math.cos(a) * r;
    const y = 50 + Math.sin(a) * r;
    return <line key={i} x1={50} y1={50} x2={x} y2={y} stroke={color} strokeWidth={long ? 13 : 11} strokeLinecap="round" />;
  });
  return (
    <svg width={size} height={size} viewBox="0 0 100 100">
      {rays}
      <circle cx="50" cy="50" r="9" fill={color} />
    </svg>
  );
};
