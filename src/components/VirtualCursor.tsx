import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SPRING, EASE_OUT } from '../lib/motion';

interface VirtualCursorProps {
  x: number; // %
  y: number; // %
  isClicking: boolean;
  isVisible?: boolean;
  label?: string;
}

/**
 * Cursor da demo. Move com spring (acelera, desacelera e assenta como uma mão real),
 * afunda no clique e a etiqueta troca com crossfade em vez de pular.
 */
export const VirtualCursor: React.FC<VirtualCursorProps> = ({ x, y, isClicking, isVisible = true, label }) => {
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="absolute pointer-events-none z-30"
          initial={{ opacity: 0, left: `${x}%`, top: `${y}%` }}
          animate={{ opacity: 1, left: `${x}%`, top: `${y}%` }}
          exit={{ opacity: 0, transition: { duration: 0.2 } }}
          transition={{ left: SPRING.cursor, top: SPRING.cursor, opacity: { duration: 0.3 } }}
          style={{ translateX: -3, translateY: -3 }}
        >
          {/* Onda do clique */}
          <AnimatePresence>
            {isClicking && (
              <motion.span
                key="ripple"
                className="absolute -top-3 -left-3 w-8 h-8 rounded-full border border-[#5AAEFF] bg-[#1A8CFF]/25"
                initial={{ scale: 0.3, opacity: 0.9 }}
                animate={{ scale: 1.6, opacity: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6, ease: EASE_OUT }}
              />
            )}
          </AnimatePresence>

          <motion.div
            className="origin-top-left"
            animate={{ scale: isClicking ? 0.82 : 1 }}
            transition={SPRING.snappy}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" className="drop-shadow-[0_4px_10px_rgba(0,0,0,0.8)]">
              <path
                d="M4.5 2.5V19.8L9.2 15.1H15.9L4.5 2.5Z"
                fill="#FFFFFF"
                stroke="#05070B"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
            </svg>

            <div className="absolute left-4 top-4">
              <AnimatePresence mode="popLayout" initial={false}>
                {label && (
                  <motion.div
                    key={label}
                    initial={{ opacity: 0, scale: 0.85, y: 4 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.35, ease: EASE_OUT }}
                    className="origin-top-left px-2 py-0.5 rounded-full bg-[#1A8CFF] text-[10px] font-medium text-white shadow-lg shadow-[#1A8CFF]/30 whitespace-nowrap"
                  >
                    {label}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
