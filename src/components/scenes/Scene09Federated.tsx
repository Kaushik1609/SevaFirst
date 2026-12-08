import React from 'react';
import { motion } from 'framer-motion';
import { Lock, Server } from 'lucide-react';

export const Scene09Federated: React.FC = () => {
  const offices = [
    { name: 'Police Vault', x: '8%', y: '14%' },
    { name: 'Telecom Vault', x: '58%', y: '14%' },
    { name: 'Bank Vault', x: '33%', y: '65%' },
  ];

  return (
    <div className="relative h-full w-full">
      <div className="absolute right-3 top-2 rounded bg-indigo-500/15 px-2.5 py-0.5 font-mono-tech text-[9px] text-indigo-300 border border-indigo-400/30">
        PROPOSED FEDERATED MODEL
      </div>

      <svg viewBox="0 0 400 260" className="absolute inset-0 h-full w-full">
        <motion.path
          d="M 115 72 L 285 72 L 200 185 Z"
          fill="none"
          stroke="rgba(56,189,248,0.5)"
          strokeWidth="2"
          strokeDasharray="6 4"
          animate={{ strokeDashoffset: [0, -20] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
        />
      </svg>

      <div className="absolute left-1/2 top-[43%] z-10 -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-400/60 bg-slate-950/95 px-4 py-1.5 text-center shadow-xl">
        <div className="font-mono-tech text-[10px] font-bold text-cyan-300">
          Match Tokens Only
        </div>
        <div className="text-[9px] text-slate-400">Zero Bulk Data Sharing</div>
      </div>

      {offices.map((enc, idx) => (
        <motion.div
          key={enc.name}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 + idx * 0.1 }}
          style={{ left: enc.x, top: enc.y }}
          className="absolute w-[34%] min-w-[125px] rounded-xl border border-slate-700 bg-slate-900/95 p-3 shadow-lg"
        >
          <div className="flex items-center justify-between">
            <Server className="h-4 w-4 text-cyan-400" />
            <Lock className="h-3.5 w-3.5 text-teal-400" />
          </div>
          <div className="mt-1.5 text-xs font-bold text-white">{enc.name}</div>
          <div className="text-[10px] text-slate-400">Raw data stays local</div>
        </motion.div>
      ))}
    </div>
  );
};
