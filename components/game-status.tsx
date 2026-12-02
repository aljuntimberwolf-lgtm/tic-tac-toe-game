
"use client";

import { motion, AnimatePresence } from "motion/react";
import { Trophy, Sparkles, CircleDot } from "lucide-react";
import type { Player } from "@/lib/game-logic";

interface GameStatusProps {
  currentPlayer: Player;
  winner: Player | null;
  isDraw: boolean;
}

export default function GameStatus({
  currentPlayer,
  winner,
  isDraw,
}: GameStatusProps) {
  const gameOver = winner !== null || isDraw;

  return (
    <div className="flex min-h-[90px] items-center justify-center text-center">
      <AnimatePresence mode="wait">
        {winner ? (
          <motion.div
            key="winner"
            initial={{ opacity: 0, y: 12, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12 }}
            className="flex items-center gap-3"
          >
            <Trophy className="text-amber-400" size={28} />

            <div>
              <h2 className="text-xl font-black text-white sm:text-2xl">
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
              </h2>
              <p className="text-sm text-slate-400">
                Congratulations! What a great move.
              </p>
            </div>

            <Sparkles className="text-amber-400" size={24} />
          </motion.div>
        ) : isDraw ? (
          <motion.div
            key="draw"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
          >
            <h2 className="text-xl font-black text-white sm:text-2xl">
              IT'S A DRAW!
            </h2>
            <p className="text-sm text-slate-400">
              Great match! Nobody takes this round.
            </p>
          </motion.div>
        ) : (
          <motion.div
            key={currentPlayer}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="flex items-center gap-3"
          >
            <CircleDot
              size={22}
              className={
                currentPlayer === "X"
                  ? "text-cyan-400"
                  : "text-fuchsia-400"
              }
            />

            <div>
              <h2 className="text-lg font-bold text-white">
                PLAYER{" "}
                <span
                  className={
                    currentPlayer === "X"
                      ? "text-cyan-400"
                      : "text-fuchsia-400"
                  }
                >
                  {currentPlayer}
                </span>
                'S TURN
              </h2>
              <p className="text-sm text-slate-400">
                Choose your next move
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
