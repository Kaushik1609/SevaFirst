import React from 'react';

interface LaptopFrameProps {
  isFullscreen: boolean;
  children: React.ReactNode;
}

export const LaptopFrame: React.FC<LaptopFrameProps> = ({ isFullscreen, children }) => {
  if (isFullscreen) {
    return (
      <div className="relative h-screen w-screen overflow-hidden bg-[#020611]">
        {children}
      </div>
    );
  }

  return (
    <div className="flex h-screen w-screen flex-col items-center justify-center bg-[#02050d] px-3 py-3 sm:px-6 sm:py-5">
      {/* Studio ambient reflection behind laptop */}
      <div
        className="pointer-events-none absolute h-[70vh] w-[80vw] rounded-full opacity-25 blur-[140px]"
        style={{
          background: 'radial-gradient(circle, rgba(14,165,233,0.22) 0%, rgba(15,23,42,0) 70%)',
        }}
      />

      {/* Laptop Lid / Display Assembly */}
      <div className="relative z-10 flex w-full max-w-[1340px] flex-1 flex-col items-center justify-center min-h-0">
        <div className="relative flex w-full flex-1 flex-col overflow-hidden rounded-[22px] border border-slate-700/70 bg-gradient-to-b from-slate-800/90 via-slate-900 to-slate-950 p-[9px] shadow-[0_32px_90px_-15px_rgba(0,0,0,0.9),0_0_0_1px_rgba(255,255,255,0.06)_inset] sm:p-[13px] max-h-[82vh] aspect-[16/9.6]">
          {/* Top bezel camera & sensor bar */}
          <div className="mb-1.5 flex items-center justify-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-slate-700 ring-1 ring-slate-600/50" />
            <span className="h-2 w-2 rounded-full bg-slate-950 ring-1 ring-slate-700/80 flex items-center justify-center">
              <span className="h-0.5 w-0.5 rounded-full bg-cyan-400/70" />
            </span>
            <span className="h-1 w-1 rounded-full bg-emerald-400/50" />
          </div>

          {/* Inner Screen Glass */}
          <div className="relative flex-1 overflow-hidden rounded-[12px] border border-slate-800/90 bg-[#030816] shadow-inner">
            {children}
          </div>

          {/* Bottom Bezel Brand Lip */}
          <div className="mt-1.5 flex items-center justify-between px-3 text-[9px] tracking-[0.26em] text-slate-500 uppercase font-mono-tech">
            <span>ANVAYA // INTELLIGENCE INTEGRATION LAYER</span>
            <span className="hidden sm:inline text-slate-600">SEVA FIRST INNOVATION CHALLENGE</span>
          </div>
        </div>

        {/* Laptop Hinge & Lower Deck */}
        <div className="relative -mt-[2px] flex w-[96%] max-w-[1280px] flex-col items-center">
          <div className="h-[8px] w-[22%] rounded-b-md bg-gradient-to-b from-slate-700 to-slate-800 border-x border-b border-slate-600/40" />
          <div className="h-[11px] w-full rounded-b-[16px] border-t border-slate-600/50 bg-gradient-to-b from-slate-700/80 via-slate-800/90 to-slate-950 shadow-[0_14px_30px_rgba(0,0,0,0.85)]" />
        </div>
      </div>
    </div>
  );
};
