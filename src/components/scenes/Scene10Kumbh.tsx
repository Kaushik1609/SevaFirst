import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, MapPin, PhoneForwarded, Users } from 'lucide-react';

export const Scene10Kumbh: React.FC = () => {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-4 px-3">
      <div className="rounded-full border border-amber-500/40 bg-amber-500/10 px-3 py-0.5 font-mono-tech text-[10px] text-amber-300">
        SIMULATED EVENT DEMO · NO LIVE SENSORS
      </div>

      <div className="flex w-full max-w-[460px] items-center justify-between gap-2">
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex-1 rounded-2xl border border-slate-700 bg-slate-900/90 p-3.5 text-center"
        >
          <PhoneForwarded className="mx-auto h-5 w-5 text-cyan-400" />
          <div className="mt-2 text-xs font-bold text-white">Helpline Call</div>
          <div className="mt-0.5 text-[10px] text-slate-400">Lost Pilgrim Report</div>
        </motion.div>

        <ArrowRight className="h-5 w-5 shrink-0 text-cyan-400 animate-pulse" />

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="flex-1 rounded-2xl border border-cyan-500/50 bg-cyan-950/35 p-3.5 text-center"
        >
          <Users className="mx-auto h-5 w-5 text-cyan-300" />
          <div className="mt-2 text-xs font-bold text-white">Crowd Zone 4B</div>
          <div className="mt-0.5 text-[10px] text-cyan-200">Density Match (Sim)</div>
        </motion.div>

        <ArrowRight className="h-5 w-5 shrink-0 text-teal-400 animate-pulse" />

        <motion.div
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="flex-1 rounded-2xl border border-teal-500/50 bg-teal-950/30 p-3.5 text-center"
        >
          <MapPin className="mx-auto h-5 w-5 text-teal-300" />
          <div className="mt-2 text-xs font-bold text-white">Booth 12 Alert</div>
          <div className="mt-0.5 text-[10px] text-teal-200">Nearest Dispatch</div>
        </motion.div>
      </div>
    </div>
  );
};
