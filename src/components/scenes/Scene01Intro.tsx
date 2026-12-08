import React from 'react';
import { motion } from 'framer-motion';

export const Scene01Intro: React.FC = () => {
  const nodes = [
    { x: 180, y: 65, label: 'Ingestion' },
    { x: 295, y: 120, label: 'Entity Graph' },
    { x: 270, y: 235, label: 'Explainability' },
    { x: 90, y: 235, label: 'Governance' },
    { x: 65, y: 120, label: 'Normalisation' },
  ];

  return (
    <div className="relative flex h-full w-full items-center justify-center">
      <svg viewBox="0 0 360 300" className="h-full max-h-[300px] w-full max-w-[420px]">
        {/* Outer rotating orbit */}
        <motion.circle
          cx="180"
          cy="155"
          r="105"
          fill="none"
          stroke="rgba(34,211,238,0.18)"
          strokeWidth="1"
          strokeDasharray="6 6"
          animate={{ rotate: 360 }}
          transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
          style={{ transformOrigin: '180px 155px' }}
        />
        <motion.circle
          cx="180"
          cy="155"
          r="68"
          fill="none"
          stroke="rgba(45,212,191,0.22)"
          strokeWidth="1"
          animate={{ rotate: -360 }}
          transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
          style={{ transformOrigin: '180px 155px' }}
        />

        {/* Connections from center to outer nodes */}
        {nodes.map((n, i) => (
          <motion.line
            key={n.label}
            x1="180"
            y1="155"
            x2={n.x}
            y2={n.y}
            stroke="rgba(56,189,248,0.45)"
            strokeWidth="1.5"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.2 + i * 0.12 }}
          />
        ))}

        {/* Perimeter links */}
        {nodes.map((n, i) => {
          const next = nodes[(i + 1) % nodes.length];
          return (
            <motion.line
              key={`${n.label}-edge`}
              x1={n.x}
              y1={n.y}
              x2={next.x}
              y2={next.y}
              stroke="rgba(34,211,238,0.22)"
              strokeWidth="1"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.1, delay: 0.6 + i * 0.1 }}
            />
          );
        })}

        {/* Outer nodes */}
        {nodes.map((n, i) => (
          <motion.g
            key={n.label}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.45, delay: 0.35 + i * 0.12 }}
          >
            <circle cx={n.x} cy={n.y} r="6" fill="#082f49" stroke="#22d3ee" strokeWidth="1.8" />
            <text
              x={n.x}
              y={n.y < 155 ? n.y - 12 : n.y + 18}
              textAnchor="middle"
              fill="#cbd5e1"
              fontSize="10"
              fontFamily="JetBrains Mono, monospace"
            >
              {n.label}
            </text>
          </motion.g>
        ))}

        {/* Center ANVAYA Core */}
        <motion.g
          initial={{ scale: 0.7, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.7 }}
        >
          <circle cx="180" cy="155" r="34" fill="rgba(8,47,73,0.9)" stroke="#22d3ee" strokeWidth="2" />
          <text
            x="180"
            y="153"
            textAnchor="middle"
            fill="#ffffff"
            fontSize="12"
            fontWeight="700"
            letterSpacing="2.5"
            fontFamily="Space Grotesk, sans-serif"
          >
            ANVAYA
          </text>
          <text
            x="180"
            y="167"
            textAnchor="middle"
            fill="#67e8f9"
            fontSize="7.5"
            letterSpacing="1.2"
            fontFamily="JetBrains Mono, monospace"
          >
            INTEGRATION
          </text>
        </motion.g>
      </svg>
    </div>
  );
};
