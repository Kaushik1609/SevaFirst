import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, ServerCog, Shield } from 'lucide-react';

export const Scene11SecurityGovernance: React.FC = () => {
  return (
    <div className="grid h-full w-full grid-cols-1 gap-4 px-2 sm:grid-cols-2 sm:px-4 items-center">
      <motion.div
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        className="rounded-2xl border border-cyan-500/45 bg-slate-900/95 p-4"
      >
        <div className="flex items-center gap-2 text-cyan-300">
          <Shield className="h-4 w-4" />
          <span className="font-mono-tech text-[11px] font-bold uppercase">Today (Prototype)</span>
        </div>
        <ul className="mt-3 space-y-2 text-xs text-slate-200">
          <li className="flex items-center gap-2">
            <CheckCircle className="h-3.5 w-3.5 text-cyan-400 shrink-0" /> Role-aware access views
          </li>
          <li className="flex items-center gap-2">
            <CheckCircle className="h-3.5 w-3.5 text-cyan-400 shrink-0" /> Source lineage & audit logs
          </li>
          <li className="flex items-center gap-2">
            <CheckCircle className="h-3.5 w-3.5 text-cyan-400 shrink-0" /> Mandatory human review
          </li>
        </ul>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.15 }}
        className="rounded-2xl border border-indigo-400/45 bg-slate-900/95 p-4"
      >
        <div className="flex items-center gap-2 text-indigo-300">
          <ServerCog className="h-4 w-4" />
          <span className="font-mono-tech text-[11px] font-bold uppercase">For Production</span>
        </div>
        <ul className="mt-3 space-y-2 text-xs text-slate-200">
          <li className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-indigo-400 shrink-0" /> Certified VAPT audit
          </li>
          <li className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-indigo-400 shrink-0" /> KMS / HSM encryption
          </li>
          <li className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-indigo-400 shrink-0" /> NIC / Sovereign cloud host
          </li>
        </ul>
      </motion.div>
    </div>
  );
};
