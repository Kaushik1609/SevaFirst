import React from 'react';
import { motion } from 'framer-motion';

export const Scene06GraphIntelligence: React.FC = () => {
  const nodes = [
    { id: 'V1', x: 75, y: 75, label: 'Victim 1', sub: '₹50k Scam', color: '#38bdf8' },
    { id: 'V2', x: 75, y: 205, label: 'Victim 2', sub: '₹30k Scam', color: '#38bdf8' },
    { id: 'PH', x: 205, y: 140, label: '98••••12', sub: 'Shared Phone', color: '#22d3ee' },
    { id: 'AC', x: 330, y: 140, label: 'Acct ••401', sub: 'Bank Node', color: '#2dd4bf' },
  ];

  const edges = [
    { from: nodes[0], to: nodes[2] },
    { from: nodes[1], to: nodes[2] },
    { from: nodes[2], to: nodes[3] },
  ];

  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center">
      <div className="absolute right-3 top-2 rounded bg-amber-500/15 px-2.5 py-0.5 font-mono-tech text-[9px] text-amber-300 border border-amber-500/30">
        SYNTHETIC GRAPH
      </div>

      <svg viewBox="0 0 410 265" className="h-full w-full max-w-[450px]">
        {edges.map((e, idx) => (
          <g key={`${e.from.id}-${e.to.id}`}>
            <motion.line
              x1={e.from.x}
              y1={e.from.y}
              x2={e.to.x}
              y2={e.to.y}
              stroke="rgba(56,189,248,0.55)"
              strokeWidth="2.2"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.4, delay: 0.08 + idx * 0.08 }}
            />
            <motion.circle
              r="3.5"
              fill="#67e8f9"
              animate={{ cx: [e.from.x, e.to.x], cy: [e.from.y, e.to.y], opacity: [0, 1, 0] }}
              transition={{ duration: 1.5, delay: 0.25 + idx * 0.2, repeat: Infinity }}
            />
          </g>
        ))}

        {nodes.map((n, idx) => (
          <motion.g
            key={n.id}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.28, delay: 0.08 + idx * 0.06 }}
          >
            <circle cx={n.x} cy={n.y} r="24" fill="#081529" stroke={n.color} strokeWidth="2.2" />
            <text
              x={n.x}
              y={n.y + 3}
              textAnchor="middle"
              fill="#ffffff"
              fontSize="10"
              fontWeight="700"
              fontFamily="Inter, sans-serif"
            >
              {n.label}
            </text>
            <text
              x={n.x}
              y={n.y + 38}
              textAnchor="middle"
              fill="#94a3b8"
              fontSize="9.5"
              fontFamily="JetBrains Mono, monospace"
            >
              {n.sub}
            </text>
          </motion.g>
        ))}
      </svg>

      <div className="rounded-full border border-slate-700 bg-slate-900/90 px-3.5 py-1 font-mono-tech text-[10px] text-cyan-200">
        Visual Lead Only · Not Proof of Guilt
      </div>
    </div>
  );
};
