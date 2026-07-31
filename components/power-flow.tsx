"use client";

import { motion } from "framer-motion";

const nodeFade = {
  hidden: { opacity: 0, scale: 0.8 },
  show: (i: number) => ({
    opacity: 1,
    scale: 1,
    transition: { delay: 0.3 + i * 0.25, duration: 0.5, ease: "easeOut" },
  }),
};

const lineDraw = {
  hidden: { pathLength: 0, opacity: 0 },
  show: (i: number) => ({
    pathLength: 1,
    opacity: 1,
    transition: { delay: i * 0.25, duration: 0.9, ease: "easeInOut" },
  }),
};

/**
 * Signature element: a schematic "power flow" line — sun to panel to home to
 * grid — echoing Jogindernagar's identity as Himachal's historic "Electric
 * City". Rendered as a hand-drawn circuit diagram rather than a stock photo.
 */
export function PowerFlow() {
  return (
    <motion.svg
      viewBox="0 0 640 420"
      className="h-full w-full"
      initial="hidden"
      animate="show"
    >
      <defs>
        <linearGradient id="pf-line" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#FACC15" />
          <stop offset="100%" stopColor="#16A34A" />
        </linearGradient>
      </defs>

      {/* dotted grid backdrop */}
      <g opacity="0.15">
        {Array.from({ length: 12 }).map((_, i) => (
          <line
            key={`v-${i}`}
            x1={i * 56}
            y1={0}
            x2={i * 56}
            y2={420}
            stroke="#0F5132"
            strokeWidth="1"
            strokeDasharray="2 6"
          />
        ))}
      </g>

      {/* transmission path: sun -> panel -> home -> grid */}
      <motion.path
        d="M 90 80 C 160 80, 170 170, 230 190 S 330 230, 370 230"
        stroke="url(#pf-line)"
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
        custom={0}
        variants={lineDraw}
      />
      <motion.path
        d="M 370 230 C 420 230, 430 300, 490 310 S 560 320, 580 320"
        stroke="url(#pf-line)"
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
        custom={1}
        variants={lineDraw}
      />

      {/* sun node */}
      <motion.g custom={0} variants={nodeFade}>
        <circle cx="90" cy="80" r="34" fill="#FACC15" opacity="0.15" />
        <circle cx="90" cy="80" r="20" fill="#FACC15" />
        {Array.from({ length: 8 }).map((_, i) => {
          const angle = (i / 8) * Math.PI * 2;
          const x1 = 90 + Math.cos(angle) * 28;
          const y1 = 80 + Math.sin(angle) * 28;
          const x2 = 90 + Math.cos(angle) * 38;
          const y2 = 80 + Math.sin(angle) * 38;
          return (
            <line
              key={i}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="#FACC15"
              strokeWidth="3"
              strokeLinecap="round"
            />
          );
        })}
      </motion.g>

      {/* panel node */}
      <motion.g custom={1} variants={nodeFade}>
        <rect x="200" y="165" width="60" height="42" rx="6" fill="#0F5132" />
        <line x1="215" y1="165" x2="215" y2="207" stroke="#FACC15" strokeWidth="1.5" opacity="0.6" />
        <line x1="230" y1="165" x2="230" y2="207" stroke="#FACC15" strokeWidth="1.5" opacity="0.6" />
        <line x1="245" y1="165" x2="245" y2="207" stroke="#FACC15" strokeWidth="1.5" opacity="0.6" />
      </motion.g>

      {/* home node */}
      <motion.g custom={2} variants={nodeFade}>
        <path d="M 340 260 L 370 232 L 400 260 V 300 H 340 Z" fill="#16A34A" />
        <rect x="358" y="272" width="14" height="28" fill="#0B1210" opacity="0.35" />
      </motion.g>

      {/* grid/tower node */}
      <motion.g custom={3} variants={nodeFade}>
        <path
          d="M 580 260 L 565 320 M 580 260 L 595 320 M 570 280 L 590 280 M 567 300 L 593 300"
          stroke="#0F5132"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <circle cx="580" cy="255" r="5" fill="#FACC15" />
      </motion.g>

      {/* meter readout near home */}
      <motion.g custom={4} variants={nodeFade}>
        <rect x="410" y="330" width="120" height="46" rx="12" fill="white" fillOpacity="0.9" stroke="#0F5132" strokeOpacity="0.15" />
        <text x="470" y="349" textAnchor="middle" fontSize="9" fontFamily="monospace" fill="#5B6B63">
          GENERATION
        </text>
        <text x="470" y="366" textAnchor="middle" fontSize="14" fontFamily="monospace" fontWeight="700" fill="#0F5132">
          5.6 MW+ TOTAL
        </text>
      </motion.g>
    </motion.svg>
  );
}
