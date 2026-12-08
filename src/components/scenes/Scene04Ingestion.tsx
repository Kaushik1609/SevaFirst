import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

export const Scene04Ingestion: React.FC = () => {
  const messyInputs = [
    { from: 'Police', val: '098-XXXX-12 · 2:15 PM IST' },
    { from: 'Telecom', val: '+9198XXXX12 · 08:45 UTC' },
    { from: 'Bank', val: '₹50,000.00 · Acct 401' },
  ];

  return (
    <div className="flex h-full w-full items-center justify-between gap-3 px-2 sm:px-4">
      {/* Left: 3 Messy Inputs */}
      <div className="flex w-[40%] flex-col gap-2.5">
        {messyInputs.map((item, i) => (
          <motion.div
            key={item.from}
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.08 + i * 0.08 }}
            className="rounded-xl border border-slate-700 bg-slate-900/90 px-3 py-2"
          >
            <div className="font-mono-tech text-[9px] text-sky-400 uppercase">{item.from} (Sim)</div>
            <div className="mt-0.5 text-[11px] font-medium text-slate-200">{item.val}</div>
          </motion.div>
        ))}
      </div>

      {/* Arrow */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.25 }}
        className="flex flex-col items-center gap-1"
      >
        <ArrowRight className="h-6 w-6 text-cyan-400 animate-pulse" />
        <span className="font-mono-tech text-[9px] text-cyan-300 uppercase">Clean</span>
      </motion.div>

      {/* Right: 1 Unified Record */}
      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.35 }}
        className="w-[42%] rounded-xl border border-teal-400/50 bg-teal-950/25 p-4 shadow-xl"
      >
        <div className="flex items-center gap-2 text-teal-300">
          <CheckCircle2 className="h-4 w-4" />
          <span className="font-mono-tech text-[11px] font-bold">UNIFIED RECORD</span>
        </div>
        <div className="mt-3 space-y-1.5 font-mono-tech text-[11px] text-slate-100">
          <div>Phone: +91 98••••12</div>
          <div>Time: 08:45 UTC</div>
          <div>Amount: ₹50,000</div>
        </div>
        <div className="mt-3 rounded bg-slate-950/80 px-2 py-1 font-mono-tech text-[9px] text-cyan-300">
          Source Links Kept Intact
        </div>
      </motion.div>
    </div>
  );
};
