import React from 'react';

export const HeroBackgroundGlow: React.FC = () => {
  return (
    <div className="absolute inset-0 pointer-events-none -z-10 overflow-hidden select-none">
      {/* Dynamic Animated Gradient Beams & Waves passing in the background */}
      <svg
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[1440px] h-[750px] opacity-75"
        viewBox="0 0 1440 750"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Linear fluid gradients with vibrant cobalt and cyan */}
          <linearGradient id="blueGlowGradient1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0051FF" stopOpacity="0.8" />
            <stop offset="35%" stopColor="#1A8CFF" stopOpacity="0.9" />
            <stop offset="70%" stopColor="#00D2FF" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#0038A8" stopOpacity="0" />
          </linearGradient>

          <linearGradient id="blueGlowGradient2" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.6" />
            <stop offset="50%" stopColor="#2563EB" stopOpacity="0.75" />
            <stop offset="100%" stopColor="#1E1B4B" stopOpacity="0" />
          </linearGradient>

          <filter id="glowFilter" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="60" result="blur" />
          </filter>
          <filter id="intenseFilter" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="35" result="blur" />
          </filter>
        </defs>

        {/* Ribbon 1: Upper sweeping wave passing across */}
        <path
          d="M-200,180 C200,60 500,280 800,140 C1100,0 1350,180 1650,90"
          stroke="url(#blueGlowGradient1)"
          strokeWidth="110"
          strokeLinecap="round"
          filter="url(#glowFilter)"
          className="animate-wave-flow-1"
        />

        {/* Ribbon 2: Secondary oscillating luminous beam */}
        <path
          d="M-150,260 C250,380 650,120 1000,260 C1300,380 1500,200 1700,240"
          stroke="url(#blueGlowGradient2)"
          strokeWidth="80"
          strokeLinecap="round"
          filter="url(#glowFilter)"
          className="animate-wave-flow-2"
        />

        {/* High-intensity central light sweep */}
        <path
          d="M200,220 Q720,80 1240,240"
          stroke="url(#blueGlowGradient1)"
          strokeWidth="45"
          strokeLinecap="round"
          filter="url(#intenseFilter)"
          className="animate-wave-flow-3 opacity-80"
        />
      </svg>

      {/* Floating Volumetric Orbs (Passing gently across the background) */}
      <div
        className="absolute top-10 left-[18%] w-[500px] h-[350px] rounded-full bg-gradient-to-r from-[#0066FF]/35 to-[#00D4FF]/20 blur-[110px] animate-orb-drift-1"
        aria-hidden="true"
      />
      <div
        className="absolute top-28 right-[15%] w-[450px] h-[380px] rounded-full bg-gradient-to-l from-[#1A8CFF]/30 to-[#2563EB]/25 blur-[120px] animate-orb-drift-2"
        aria-hidden="true"
      />
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[720px] h-[260px] rounded-full bg-[#1A8CFF]/20 blur-[90px] animate-pulse-subtle"
        aria-hidden="true"
      />

      {/* Ambient Grid overlay with fade mask */}
      <div
        className="absolute inset-0 opacity-[0.04] [background-image:linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)] [background-size:4rem_4rem] [mask-image:radial-gradient(ellipse_70%_55%_at_50%_25%,black_70%,transparent_100%)]"
        aria-hidden="true"
      />
    </div>
  );
};
