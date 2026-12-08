import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUp, Layers, ShieldCheck } from 'lucide-react';

export const Scene03IntegrationLayer: React.FC = () => {
  const processSteps = ['Ingest', 'Normalise', 'Resolve', 'Graph', 'Dossier'];

  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-2.5 px-2">
      {/* Top Tier: Human Review */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, delay: 0.12 }}
        className="w-full max-w-[460px] rounded-xl border border-teal-400/50 bg-teal-950/35 px-4 py-2.5 text-teal-200"
      >
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono-tech text-[10px] font-semibold tracking-wider sm:text-[11px]">
            EXPLAINABLE HUMAN REVIEW & DOSSIERS
          </span>
          <ShieldCheck className="h-4 w-4 shrink-0 text-teal-300" />
        </div>
        <p className="mt-0.5 text-[10px] text-slate-300/90">
          Officer verification · Traceable evidence · Zero automated guilt
        </p>
      </motion.div>

      <div className="flex items-center gap-4 text-cyan-400/80">
        <ArrowUp className="h-3.5 w-3.5 animate-bounce" />
        <span className="font-mono-tech text-[9px] tracking-widest text-slate-400 uppercase">
          Scored Leads & Lineage Only
        </span>
        <ArrowUp className="h-3.5 w-3.5 animate-bounce" />
      </div>

      {/* Middle Tier: Process-to-Process ANVAYA Bus */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.35, delay: 0.06 }}
        className="w-full max-w-[460px] rounded-xl border border-cyan-400/60 bg-cyan-950/45 px-3.5 py-3 text-cyan-100 shadow-[0_0_28px_rgba(34,211,238,0.16)]"
      >
        <div className="flex items-center justify-between gap-2 mb-2">
          <span className="font-mono-tech text-[10px] font-semibold tracking-wider sm:text-[11px]">
            ANVAYA PROCESS-TO-PROCESS INTEGRATION BUS
          </span>
          <Layers className="h-4 w-4 shrink-0 text-cyan-300" />
        </div>

        <div className="flex items-center justify-between gap-1">
          {processSteps.map((step, i) => (
            <React.Fragment key={step}>
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.18 + i * 0.08 }}
                className="flex-1 rounded-md border border-cyan-400/35 bg-slate-950/85 px-1.5 py-1.5 text-center font-mono-tech text-[9px] font-medium text-cyan-200"
              >
                {step}
              </motion.div>
              {i < processSteps.length - 1 && (
                <ArrowRight className="h-3 w-3 shrink-0 text-cyan-400 animate-pulse" />
              )}
            </React.Fragment>
          ))}
        </div>
      </motion.div>

      <div className="flex items-center gap-4 text-cyan-400/80">
        <ArrowUp className="h-3.5 w-3.5 animate-bounce" />
        <span className="font-mono-tech text-[9px] tracking-widest text-slate-400 uppercase">
          Policy-Gated Read-Only Connectors
        </span>
        <ArrowUp className="h-3.5 w-3.5 animate-bounce" />
      </div>

      {/* Bottom Tier: Legacy Systems */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="w-full max-w-[460px] rounded-xl border border-slate-700/80 bg-slate-900/85 px-4 py-2.5 text-slate-300"
      >
        <span className="font-mono-tech text-[10px] font-semibold tracking-wider sm:text-[11px]">
          EXISTING AGENCY SYSTEMS (UNMODIFIED)
        </span>
        <p className="mt-0.5 text-[10px] text-slate-400">
          Cyber Portal · Telecom Metadata · Banking Alerts · Municipal Logs
        </p>
      </motion.div>
    </div>
  );
};
