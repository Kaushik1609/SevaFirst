import React from 'react';
import { motion } from 'framer-motion';

export const Scene12BusinessModel: React.FC = () => {
  const revenue = ['Setup & Integration', 'Annual License', 'Support & SLA', 'New Connectors', 'Officer Training'];
  const costs = ['Engineering', 'Infrastructure', 'Integration', 'Security', 'Deployment', 'Support'];

  return (
    <div className="flex h-full w-full flex-col justify-center gap-3 px-2 sm:px-4">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-xl border border-cyan-500/45 bg-slate-900/95 p-3.5"
        >
          <div className="font-mono-tech text-[10px] font-bold text-cyan-300 uppercase">
            5 Revenue Streams
          </div>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {revenue.map((r) => (
              <span
                key={r}
                className="rounded-lg border border-cyan-500/25 bg-cyan-950/40 px-2.5 py-1 text-[11px] text-slate-100"
              >
                {r}
              </span>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.12 }}
          className="rounded-xl border border-teal-500/45 bg-slate-900/95 p-3.5"
        >
          <div className="font-mono-tech text-[10px] font-bold text-teal-300 uppercase">
            6 Cost Categories
          </div>
          <div className="mt-2 grid grid-cols-2 gap-1.5">
            {costs.map((c) => (
              <span
                key={c}
                className="rounded-lg border border-slate-800 bg-slate-950/80 px-2 py-1 text-[11px] text-slate-200"
              >
                {c}
              </span>
            ))}
          </div>
        </motion.div>
      </div>

      <div className="rounded-lg border border-slate-700 bg-slate-950/90 px-3 py-2 text-center text-[11px] text-slate-300">
        Pricing depends on deployment model, integrations, users, infra & SLAs.
      </div>
    </div>
  );
};
