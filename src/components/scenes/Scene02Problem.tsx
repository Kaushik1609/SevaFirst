import React from 'react';
import { motion } from 'framer-motion';
import { Landmark, PhoneCall, ShieldAlert, Clock } from 'lucide-react';

export const Scene02Problem: React.FC = () => {
  const silos = [
    { icon: ShieldAlert, office: 'Police Portal', clue: '"राजेश कुमार" · ₹50,000', x: '6%', y: '14%' },
    { icon: PhoneCall, office: 'Telecom Records', clue: 'SIM: 98••••12 · Active', x: '56%', y: '14%' },
    { icon: Landmark, office: 'Bank Alert', clue: 'Transfer → Acct ••401', x: '31%', y: '62%' },
  ];

  return (
    <div className="relative h-full w-full">
      <svg viewBox="0 0 400 260" className="absolute inset-0 h-full w-full opacity-60">
        <motion.line
          x1="120"
          y1="72"
          x2="280"
          y2="72"
          stroke="#f87171"
          strokeWidth="2"
          strokeDasharray="6 6"
          animate={{ strokeDashoffset: [0, -24] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
        />
        <motion.line
          x1="110"
          y1="95"
          x2="180"
          y2="170"
          stroke="#f87171"
          strokeWidth="2"
          strokeDasharray="6 6"
        />
        <motion.line
          x1="290"
          y1="95"
          x2="220"
          y2="170"
          stroke="#f87171"
          strokeWidth="2"
          strokeDasharray="6 6"
        />
      </svg>

      {/* Center Bottleneck Pill */}
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.25 }}
        className="absolute left-1/2 top-[44%] z-10 -translate-x-1/2 -translate-y-1/2 rounded-full border border-rose-500/50 bg-rose-950/90 px-4 py-1.5 shadow-xl"
      >
        <div className="flex items-center gap-1.5 font-mono-tech text-[11px] font-semibold text-rose-200">
          <Clock className="h-3.5 w-3.5" />
          <span>No Shared Link</span>
        </div>
      </motion.div>

      {silos.map((silo, i) => {
        const Icon = silo.icon;
        return (
          <motion.div
            key={silo.office}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 + i * 0.1 }}
            style={{ left: silo.x, top: silo.y }}
            className="absolute w-[38%] min-w-[140px] rounded-xl border border-slate-700 bg-slate-900/90 p-3 shadow-lg"
          >
            <div className="flex items-center gap-2 text-cyan-300">
              <Icon className="h-4 w-4 shrink-0" />
              <span className="text-xs font-bold text-white">{silo.office}</span>
            </div>
            <div className="mt-1 font-mono-tech text-[10px] text-slate-300">{silo.clue}</div>
          </motion.div>
        );
      })}
    </div>
  );
};
