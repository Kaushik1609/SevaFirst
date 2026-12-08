import React from 'react';
import { motion } from 'framer-motion';
import { Compass } from 'lucide-react';

export const Scene13ClosingPilot: React.FC = () => {
  const stages = [
    '1. Discovery',
    '2. Use Case',
    '3. Sandbox',
    '4. Controlled Pilot',
    '5. Evaluation',
    '6. Expansion',
  ];

  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-3.5 px-2">
      <div className="rounded-full border border-emerald-500/45 bg-emerald-500/10 px-3 py-0.5 font-mono-tech text-[10px] text-emerald-300 uppercase">
        Proposed Journey · Not an Existing Pilot
      </div>

      <div className="grid w-full max-w-[460px] grid-cols-2 gap-2 sm:grid-cols-3">
        {stages.map((st, idx) => (
          <motion.div
            key={st}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.06 + idx * 0.06 }}
            className={`rounded-xl border px-3 py-2.5 text-center text-xs font-semibold ${
              idx === 3
                ? 'border-cyan-400/70 bg-cyan-950/50 text-cyan-100 shadow-[0_0_20px_rgba(34,211,238,0.18)]'
                : 'border-slate-700 bg-slate-900/90 text-slate-200'
            }`}
          >
            {st}
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="flex w-full max-w-[460px] items-center gap-2.5 rounded-xl border border-teal-500/45 bg-slate-950/90 px-4 py-2.5 text-xs text-slate-200"
      >
        <Compass className="h-4 w-4 shrink-0 text-teal-400" />
        <span>
          <strong className="text-teal-300">Illustrative Proposed Pilot:</strong> Cyber-fraud cross-record discovery
        </span>
      </motion.div>
    </div>
  );
};
