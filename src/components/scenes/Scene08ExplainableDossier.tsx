import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, UserCheck2 } from 'lucide-react';

export const Scene08ExplainableDossier: React.FC = () => {
  const rows = [
    'Police + Telecom + Bank Records Linked',
    'Candidate Name Match Explained (98••••12)',
    '4-Minute Split Pattern Cited With Proof',
  ];

  return (
    <div className="flex h-full w-full items-center justify-center px-3">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
        className="w-full max-w-[420px] rounded-2xl border border-cyan-500/45 bg-slate-900/95 p-5 shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="text-sm font-bold text-white">1-Click Officer Dossier</div>
          <span className="rounded bg-cyan-500/15 px-2.5 py-0.5 font-mono-tech text-[9px] text-cyan-300">
            SOURCE-CITED
          </span>
        </div>

        <div className="mt-3.5 space-y-2.5">
          {rows.map((text, i) => (
            <motion.div
              key={text}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.12 + i * 0.1 }}
              className="flex items-center gap-2.5 rounded-lg border border-slate-800 bg-slate-950/80 px-3 py-2 text-xs text-slate-200"
            >
              <CheckCircle2 className="h-4 w-4 shrink-0 text-teal-400" />
              <span>{text}</span>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
          className="mt-4 flex items-center justify-between rounded-xl border border-emerald-500/50 bg-emerald-950/30 px-3.5 py-2.5 text-emerald-200"
        >
          <div className="flex items-center gap-2 text-xs font-bold">
            <UserCheck2 className="h-4 w-4 text-emerald-300" />
            <span>Human Officer Sign-Off</span>
          </div>
          <span className="font-mono-tech text-[10px] text-emerald-300">MANDATORY</span>
        </motion.div>
      </motion.div>
    </div>
  );
};
