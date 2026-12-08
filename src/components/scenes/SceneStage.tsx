import React from 'react';
import { motion } from 'framer-motion';
import { ShieldAlert } from 'lucide-react';
import { EvidenceClassification, SceneDefinition } from '../../types/presentation';

interface SceneStageProps {
  scene: SceneDefinition;
  children: React.ReactNode;
}

const badgeStyles: Record<EvidenceClassification, string> = {
  'PROTOTYPE CAPABILITY': 'border-cyan-500/40 bg-cyan-500/10 text-cyan-300',
  'SYNTHETIC DEMONSTRATION': 'border-amber-500/40 bg-amber-500/10 text-amber-300',
  'SIMULATED CONNECTOR': 'border-sky-500/40 bg-sky-500/10 text-sky-300',
  'ARCHITECTURAL OVERVIEW': 'border-teal-500/40 bg-teal-500/10 text-teal-300',
  'PROPOSED FRAMEWORK': 'border-indigo-400/40 bg-indigo-500/10 text-indigo-300',
  'PROPOSED PILOT': 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300',
};

export const SceneStage: React.FC<SceneStageProps> = ({ scene, children }) => {
  return (
    <div className="relative z-10 flex h-full w-full flex-col justify-between px-5 py-4 sm:px-9 sm:py-5">
      {/* Top Minimal Strip */}
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono-tech text-[10px] tracking-[0.2em] text-cyan-400/90 uppercase">
          {scene.act} · {String(scene.id).padStart(2, '0')} / 13
        </span>

        <span
          className={`rounded-full border px-2.5 py-0.5 font-mono-tech text-[9px] tracking-[0.12em] uppercase ${
            badgeStyles[scene.classification]
          }`}
        >
          {scene.classification}
        </span>
      </div>

      {/* Main Split Content: Ultra-Clean Headline Left + Big Visual Right */}
      <div className="my-auto grid grid-cols-1 items-center gap-5 py-1 lg:grid-cols-12 lg:gap-8">
        {/* Left: Crisp Big Idea Only */}
        <div className="flex flex-col justify-center lg:col-span-5">
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="font-display text-2xl font-bold leading-[1.15] tracking-tight text-white sm:text-3xl xl:text-[38px]"
          >
            {scene.title}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, delay: 0.06 }}
            className="mt-3 text-base font-medium leading-snug text-cyan-200 sm:text-lg"
          >
            {scene.mainStatement}
          </motion.p>

          {scene.supportingPoints[0] && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.25, delay: 0.12 }}
              className="mt-3 flex items-center gap-2 text-xs text-slate-300 sm:text-sm"
            >
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
              <span>{scene.supportingPoints[0]}</span>
            </motion.div>
          )}

          {scene.principleNote && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.25, delay: 0.18 }}
              className="mt-4 inline-flex w-fit items-center gap-1.5 rounded-lg border border-slate-700/70 bg-slate-900/75 px-2.5 py-1 font-mono-tech text-[10px] text-teal-300"
            >
              <ShieldAlert className="h-3.5 w-3.5 shrink-0" />
              <span>{scene.principleNote}</span>
            </motion.div>
          )}
        </div>

        {/* Right: Hero Visual Stage */}
        <div className="flex items-center justify-center lg:col-span-7">
          <div className="relative flex h-[255px] w-full items-center justify-center overflow-hidden rounded-2xl border border-slate-800/80 bg-slate-950/70 p-4 shadow-[0_0_50px_rgba(6,182,212,0.08)_inset] sm:h-[340px] xl:h-[385px]">
            {children}
          </div>
        </div>
      </div>

      <div className="h-2" />
    </div>
  );
};
