import { motion } from 'framer-motion'

export function SketchCircle({ children }) {
  return (
    <span className="relative inline-block px-1.5">
      <span className="relative z-10">{children}</span>
      <svg
        viewBox="0 0 120 48"
        fill="none"
        preserveAspectRatio="none"
        className="pointer-events-none absolute -inset-x-1.5 -inset-y-1 h-[calc(100%+8px)] w-[calc(100%+12px)]"
      >
        <motion.path
          d="M14 34C4 22 18 6 62 5C104 4 118 16 112 29C106 42 54 46 20 40C8 38 6 31 12 24"
          stroke="var(--accent)"
          strokeWidth="2.2"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.3, ease: 'easeOut' }}
        />
      </svg>
    </span>
  )
}

export function SketchUnderline({ className = '' }) {
  return (
    <svg
      viewBox="0 0 140 12"
      fill="none"
      preserveAspectRatio="none"
      className={`h-2.5 w-full ${className}`}
    >
      <motion.path
        d="M2 8.5C38 4.5 96 3.5 138 7.5"
        stroke="var(--accent)"
        strokeWidth="2"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: false, amount: 0.3 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      />
    </svg>
  )
}

export function SketchDivider() {
  return (
    <svg
      viewBox="0 0 1000 14"
      fill="none"
      preserveAspectRatio="none"
      className="my-16 h-3 w-full opacity-50"
    >
      <path
        d="M2 8C240 4 520 11 780 6C890 4 950 7 998 6"
        stroke="var(--sketch)"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeDasharray="6 6"
      />
    </svg>
  )
}

export function HeroSketch() {
  return (
    <svg
      viewBox="0 0 460 340"
      fill="none"
      className="h-auto w-full max-w-md select-none"
      aria-hidden="true"
    >
      {/* Wireframe Terminal */}
      <motion.path
        d="M72 64C160 61 258 62 346 65C348 124 349 182 345 236C254 239 158 238 74 235C71 178 70 120 72 64Z"
        stroke="var(--sketch)"
        strokeWidth="1.6"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.9, ease: 'easeOut' }}
      />
      <path d="M73 92C160 90 256 91 346 92" stroke="var(--sketch)" strokeWidth="1.2" />
      <circle cx="92" cy="78" r="3" stroke="var(--sketch)" strokeWidth="1.2" />
      <circle cx="106" cy="78" r="3" stroke="var(--sketch)" strokeWidth="1.2" />
      <circle cx="120" cy="78" r="3" stroke="var(--sketch)" strokeWidth="1.2" />

      {/* Fluid Velocity Vectors */}
      <motion.path
        d="M110 145C155 120 205 122 252 146C285 162 320 156 365 132"
        stroke="var(--accent)"
        strokeWidth="1.8"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.8, delay: 0.35 }}
      />
      <path d="M356 127L367 131L361 141" stroke="var(--accent)" strokeWidth="1.8" strokeLinecap="round" />

      <motion.path
        d="M108 175C155 154 210 160 258 180C295 196 332 192 374 172"
        stroke="var(--accent)"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeDasharray="4 4"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.8, delay: 0.5 }}
      />

      {/* Minimal Neural Nodes */}
      <circle cx="290" cy="272" r="6" stroke="var(--sketch)" strokeWidth="1.5" />
      <circle cx="342" cy="256" r="6" stroke="var(--accent)" strokeWidth="1.6" />
      <circle cx="342" cy="292" r="6" stroke="var(--sketch)" strokeWidth="1.5" />
      <circle cx="394" cy="274" r="6" stroke="var(--sketch)" strokeWidth="1.5" />
      <path
        d="M296 270L336 258M296 274L336 290M348 258L388 272M348 290L388 276"
        stroke="var(--sketch)"
        strokeWidth="1.1"
        opacity="0.7"
      />

      {/* Technical Margin Annotations */}
      <text x="74" y="46" fill="var(--text-secondary)" className="font-mono text-[11px]">
        // wireframe_viewport.cpp
      </text>
      <text x="358" y="118" fill="var(--accent)" className="font-mono text-[11px]">
        v(x, y)
      </text>
      <text x="278" y="318" fill="var(--text-secondary)" className="font-mono text-[11px]">
        local_inference_graph
      </text>
    </svg>
  )
}