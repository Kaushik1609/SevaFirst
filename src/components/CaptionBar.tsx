import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';

interface CaptionBarProps {
  visible: boolean;
  text: string;
}

export const CaptionBar: React.FC<CaptionBarProps> = ({ visible, text }) => {
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-[74px] z-30 flex justify-center px-4 sm:bottom-[82px] sm:px-10">
      <AnimatePresence mode="wait">
        {visible && text && (
          <motion.div
            key={text}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.22 }}
            className="max-w-3xl rounded-lg border border-slate-700/60 bg-slate-950/85 px-4 py-2 text-center shadow-xl backdrop-blur-md"
          >
            <p className="text-xs font-medium leading-relaxed text-slate-100 sm:text-sm">
              {text}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
