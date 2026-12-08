import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export const Scene07MuleChain: React.FC = () => {
  const hops = [
    { step: 'VICTIM', val: '₹50,000', time: '0 min', tone: 'border-slate-600 bg-slate-900' },
    { step: 'SPLIT', val: '₹25k + ₹25k', time: '2 min', tone: 'border-cyan-500/60 bg-cyan-950/40' },
    { step: 'MULE HUB', val: '1 Collector', time: '4 min', tone: 'border-amber-500/60 bg-amber-950/35' },
  ];

  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-5 px-2">
      <div className="rounded-full border border-amber-500/40 bg-amber-500/10 px-3 py-0.5 font-mono-tech text-[10px] text-amber-300">
        SYNTHETIC EXAMPLE · CLUSTER ≠ CRIMINAL SYNDICATE
      </div>

      <div className="flex w-full max-w-[460px] items-center justify-between gap-2">
        {hops.map((hop, idx) => (
          <React.Fragment key={hop.step}>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08 + idx * 0.12 }}
              className={`flex-1 rounded-2xl border p-4 text-center shadow-lg ${hop.tone}`}
            >
              <div className="font-mono-tech text-[10px] font-semibold text-cyan-300">{hop.step}</div>
              <div className="mt-1.5 text-base font-bold text-white">{hop.val}</div>
              <div className="mt-1 font-mono-tech text-[10px] text-slate-400">{hop.time}</div>
            </motion.div>

            {idx < hops.length - 1 && (
              <ArrowRight className="h-5 w-5 shrink-0 text-cyan-400 animate-pulse" />
            )}
          </React.Fragment>
        ))}
      </div>

      <div className="rounded-lg border border-slate-800 bg-slate-900/80 px-4 py-1.5 text-xs text-slate-300">
        Shows fast money movement so officers act before cash-out.
      </div>
    </div>
  );
};
