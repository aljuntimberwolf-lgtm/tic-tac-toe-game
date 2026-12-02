
"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import confetti from "canvas-confetti";
import { Trophy, RotateCcw, X, Handshake } from "lucide-react";
import type { Player } from "@/lib/game-logic";

interface WinnerModalProps {
  winner: Player | null;
  isDraw: boolean;
  isOpen: boolean;
  onPlayAgain: () => void;
  onClose: () => void;
}

export default function WinnerModal({
  winner,
  isDraw,
  isOpen,
  onPlayAgain,
  onClose,
}: WinnerModalProps) {
  useEffect(() => {
    if (!isOpen || !winner) return;

    const duration = 2500;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 60,
        origin: { x: 0, y: 0.7 },
      });

      confetti({
        particleCount: 5,
        angle: 120,
        spread: 60,
        origin: { x: 1, y: 0.7 },
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };

    frame();
  }, [isOpen, winner]);

  return (
    <AnimatePresence>
      {isOpen && (winner || isDraw) && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.75, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            transition={{
              type: "spring",
              stiffness: 260,
              damping: 20,
            }}
            onClick={(event) => event.stopPropagation()}
            className="relative w-full max-w-sm overflow-hidden rounded-3xl border border-white/10 bg-[#111827] p-8 text-center shadow-2xl"
            role="dialog"
            aria-modal="true"
            aria-labelledby="winner-title"
          >
            <button
              onClick={onClose}
              aria-label="Close celebration"
              className="absolute right-4 top-4 rounded-full p-2 text-slate-400 transition hover:bg-white/10 hover:text-white"
            >
              <X size={20} />
            </button>

            <div className="pointer-events-none absolute -left-20 -top-20 h-48 w-48 rounded-full bg-cyan-500/10 blur-[70px]" />
            <div className="pointer-events-none absolute -bottom-20 -right-20 h-48 w-48 rounded-full bg-fuchsia-500/10 blur-[70px]" />

            <motion.div
              initial={{ scale: 0, rotate: -30 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{
                delay: 0.15,
                type: "spring",
                stiffness: 200,
              }}
              className="relative mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full border border-amber-400/30 bg-amber-400/10"
            >
              {winner ? (
                <Trophy size={38} className="text-amber-400" />
              ) : (
                <Handshake size={38} className="text-cyan-400" />
              )}
            </motion.div>

            <h2
              id="winner-title"
              className="relative text-3xl font-black text-white"
            >
              {winner ? (
                <>
                  PLAYER{" "}
                  <span
                    className={
                      winner === "X"
                        ? "text-cyan-400"
                        : "text-fuchsia-400"
                    }
                  >
                    {winner}
                  </span>{" "}
                  WINS!
                </>
              ) : (
                "IT'S A DRAW!"
              )}
            </h2>

            <p className="relative mt-3 text-sm leading-relaxed text-slate-400">
              {winner
                ? "Incredible performance! You dominated the board."
                : "What a match! Both players gave it their best."}
            </p>

            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={onPlayAgain}
              className="relative mt-8 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 px-5 py-4 font-bold text-white shadow-lg shadow-cyan-500/20 transition hover:brightness-110"
            >
              <RotateCcw size={18} />
              PLAY AGAIN
            </motion.button>

            <button
              onClick={onClose}
              className="relative mt-4 text-sm font-medium text-slate-400 transition hover:text-white"
            >
              View scoreboard
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
