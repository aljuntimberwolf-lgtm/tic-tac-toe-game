
"use client";

import { motion } from "motion/react";
import type { Cell } from "@/lib/game-logic";

interface GameCellProps {
  value: Cell;
  index: number;
  isWinning: boolean;
  disabled: boolean;
  onClick: (index: number) => void;
}

export default function GameCell({
  value,
  index,
  isWinning,
  disabled,
  onClick,
}: GameCellProps) {
  return (
    <motion.button
      type="button"
      aria-label={
        value
          ? `Cell ${index + 1}: ${value}`
          : `Cell ${index + 1}: empty`
      }
      whileHover={!disabled ? { scale: 1.04 } : undefined}
      whileTap={!disabled ? { scale: 0.94 } : undefined}
      onClick={() => onClick(index)}
      disabled={disabled}
      className={`
        relative flex aspect-square w-full items-center justify-center
        overflow-hidden rounded-2xl border
        bg-white/[0.04] transition-colors duration-300
        ${
          isWinning
            ? "border-emerald-400/70 bg-emerald-400/10 shadow-[0_0_25px_rgba(52,211,153,0.15)]"
            : "border-white/10 hover:border-white/25 hover:bg-white/[0.07]"
        }
        ${!disabled ? "cursor-pointer" : "cursor-default"}
      `}
    >
      {value && (
        <motion.span
          key={value}
          initial={{ opacity: 0, scale: 0.3, rotate: -25 }}
          animate={{
            opacity: 1,
            scale: 1,
            rotate: 0,
          }}
          transition={{
            type: "spring",
            stiffness: 300,
            damping: 18,
          }}
          className={`
            select-none text-5xl font-black sm:text-6xl md:text-7xl
            ${
              value === "X"
                ? "text-cyan-400 drop-shadow-[0_0_15px_rgba(34,211,238,0.45)]"
                : "text-fuchsia-400 drop-shadow-[0_0_15px_rgba(232,121,249,0.45)]"
            }
          `}
        >
          {value}
        </motion.span>
      )}

      {isWinning && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="pointer-events-none absolute inset-0 rounded-2xl ring-2 ring-emerald-400/50"
        />
      )}
    </motion.button>
  );
}
