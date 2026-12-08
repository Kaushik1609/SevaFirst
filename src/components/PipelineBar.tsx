import React from 'react';
import { motion } from 'framer-motion';

interface PipelineBarProps {
  currentSceneId: number;
  onJumpToScene: (index: number) => void;
}

const PHASES = [
  { id: 1, label: '1. Silo Problem', scenes: [1, 2], targetIndex: 0 },
  { id: 2, label: '2. Ingest & Match', scenes: [3, 4, 5], targetIndex: 2 },
  { id: 3, label: '3. Graph & Dossier', scenes: [6, 7, 8], targetIndex: 5 },
  { id: 4, label: '4. Scale & Pilot', scenes: [9, 10, 11, 12, 13], targetIndex: 8 },
];

const LIVE_TAG: Record<number, string> = {
  1: 'Live Demo: ₹50k Scam Case (Synthetic)',
  2: '3 Offices · Disconnected Records',
  3: 'Overlaying Existing Systems',
  4: 'Cleaning Messy Inputs',
  5: 'Matching Hindi & English Names',
  6: 'Mapping Shared Phone & Device',
  7: 'Tracing 4-Min Money Split',
  8: 'Dossier Ready for Officer Check',
  9: 'Data Stays Inside Each Office',
  10: 'Civic Demo: Kumbh Lost-Person',
  11: 'Prototype vs Production Security',
  12: 'Modular Gov Procurement',
  13: 'Proposed Cyber-Fraud Pilot',
};

export const PipelineBar: React.FC<PipelineBarProps> = ({ currentSceneId, onJumpToScene }) => {
  const activeIdx = PHASES.findIndex((p) => p.scenes.includes(currentSceneId));

  return (
    <div className="relative z-20 border-b border-slate-800/80 bg-slate-950/80 px-4 py-2.5 backdrop-blur-md sm:px-7">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3">
        {/* 4 Clear Visual Phases */}
        <div className="flex flex-1 items-center gap-1.5 sm:gap-2.5 overflow-x-auto no-scrollbar">
          {PHASES.map((phase, idx) => {
            const isActive = idx === activeIdx;
            const isDone = idx < activeIdx;
            return (
              <React.Fragment key={phase.id}>
                <button
                  type="button"
                  onClick={() => onJumpToScene(phase.targetIndex)}
                  className={`flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-medium transition ${
                    isActive
                      ? 'border-cyan-400/70 bg-cyan-500/20 text-cyan-100 shadow-[0_0_14px_rgba(34,211,238,0.25)]'
                      : isDone
                        ? 'border-teal-500/40 bg-teal-500/10 text-teal-300'
                        : 'border-slate-800 bg-slate-900/60 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      isActive ? 'bg-cyan-300 animate-ping' : isDone ? 'bg-teal-400' : 'bg-slate-600'
                    }`}
                  />
                  <span>{phase.label}</span>
                </button>
                {idx < PHASES.length - 1 && (
                  <div className="hidden h-[2px] w-6 overflow-hidden bg-slate-800 md:block">
                    {(isDone || isActive) && (
                      <motion.div
                        initial={{ x: '-100%' }}
                        animate={{ x: isDone ? '0%' : '100%' }}
                        transition={
                          isDone ? { duration: 0.3 } : { duration: 1, repeat: Infinity, ease: 'linear' }
                        }
                        className="h-full w-full bg-gradient-to-r from-teal-400 to-cyan-300"
                      />
                    )}
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>

        {/* Single Crisp Live Story Pill */}
        <motion.div
          key={currentSceneId}
          initial={{ opacity: 0, y: -3 }}
          animate={{ opacity: 1, y: 0 }}
          className="hidden shrink-0 items-center gap-1.5 rounded-full border border-cyan-500/35 bg-cyan-950/50 px-3 py-1 font-mono-tech text-[10px] text-cyan-200 lg:flex"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-pulse" />
          <span>{LIVE_TAG[currentSceneId]}</span>
        </motion.div>
      </div>
    </div>
  );
};
