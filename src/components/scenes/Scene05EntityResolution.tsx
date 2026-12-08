import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, UserCheck } from 'lucide-react';

export const Scene05EntityResolution: React.FC = () => {
  return (
    <div className="flex h-full w-full items-center justify-between gap-3 px-2 sm:px-5">
      {/* Left: Two Different Scripts */}
      <div className="flex w-[42%] flex-col gap-3">
        <motion.div
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.08 }}
          className="rounded-xl border border-slate-700 bg-slate-900/95 p-3"
        >
          <span className="font-mono-tech text-[9px] text-cyan-400 uppercase">Police Record</span>
          <div className="mt-1 text-base font-bold text-white">राजेश कुमार</div>
          <div className="font-mono-tech text-[10px] text-slate-400">Phone: 98••••12</div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.16 }}
          className="rounded-xl border border-slate-700 bg-slate-900/95 p-3"
        >
          <span className="font-mono-tech text-[9px] text-sky-400 uppercase">Bank Record</span>
          <div className="mt-1 text-base font-bold text-white">Rajesh Kumar</div>
          <div className="font-mono-tech text-[10px] text-slate-400">Phone: 98••••12</div>
        </motion.div>
      </div>

      <ArrowRight className="h-6 w-6 shrink-0 text-cyan-400 animate-pulse" />

      {/* Right: Candidate Match */}
      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.28 }}
        className="w-[42%] rounded-xl border border-amber-400/55 bg-slate-900/95 p-4 shadow-xl"
      >
        <div className="flex items-center gap-2 text-amber-300">
          <UserCheck className="h-4 w-4" />
          <span className="font-mono-tech text-[11px] font-bold uppercase">Candidate Match</span>
        </div>

        <div className="mt-3">
          <div className="flex justify-between font-mono-tech text-[10px] text-slate-300">
            <span>Name + Phone Clue</span>
            <span className="text-cyan-300">Strong</span>
          </div>
          <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-800">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: '90%' }}
              transition={{ duration: 0.7, delay: 0.35 }}
              className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-teal-300"
            />
          </div>
        </div>

        <div className="mt-3 rounded-lg border border-amber-500/35 bg-amber-500/10 px-2.5 py-1.5 text-[10px] font-medium text-amber-200">
          Not confirmed identity. Officer checks first.
        </div>
      </motion.div>
    </div>
  );
};
