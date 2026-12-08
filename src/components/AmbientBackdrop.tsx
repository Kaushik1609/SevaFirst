import React from 'react';

export const AmbientBackdrop: React.FC = () => {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden bg-[#030816]">
      {/* Base deep navy vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 60% at 50% 40%, rgba(14, 42, 71, 0.38) 0%, rgba(3, 8, 22, 0.94) 70%, #020510 100%)',
        }}
      />

      {/* Slow drifting cyan/teal ambient light fields */}
      <div
        className="animate-slow-drift absolute -left-24 -top-24 h-[420px] w-[420px] rounded-full opacity-25 blur-[110px]"
        style={{ background: 'radial-gradient(circle, rgba(34,211,238,0.45), transparent 70%)' }}
      />
      <div
        className="animate-slow-drift absolute -bottom-32 -right-20 h-[460px] w-[460px] rounded-full opacity-20 blur-[120px]"
        style={{
          background: 'radial-gradient(circle, rgba(45,212,191,0.4), transparent 70%)',
          animationDelay: '-9s',
        }}
      />

      {/* Subtle architectural grid */}
      <div className="cinematic-grid absolute inset-0 opacity-65" />

      {/* Ultra-subtle scanline depth */}
      <div className="scanline-overlay absolute inset-0 opacity-20" />
    </div>
  );
};
