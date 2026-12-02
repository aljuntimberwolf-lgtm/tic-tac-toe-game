
"use client";

import { motion } from "motion/react";
import { Trophy, Users, Minus } from "lucide-react";
import type { Player } from "@/lib/game-logic";

interface GameScoreboardProps {
  scores: {
    X: number;
    O: number;
    draws: number;
  };
  currentPlayer: Player;
}

export default function GameScoreboard({
  scores,
  currentPlayer,
}: GameScoreboardProps) {
  const scoreItems = [
    {
      player: "X",
      label: "PLAYER X",
      score: scores.X,
      icon: Users,
      color: "text-cyan-400",
      active: currentPlayer === "X",
    },
    {
      player: "O",
      label: "PLAYER O",
      score: scores.O,
      icon: Users,
      color: "text-fuchsia-400",
      active: currentPlayer === "O",
    },
    {
      player: "draw",
      label: "DRAWS",
      score: scores.draws,
      icon: Minus,
      color: "text-slate-300",
      active: false,
    },
  ];

  return (
    <div className="grid grid-cols-3 gap-3">
      {scoreItems.map((item) => {
        const Icon = item.icon;

        return (
          <motion.div
            key={item.player}
            animate={{
              borderColor: item.active
                ? "rgba(34,211,238,0.5)"
                : "rgba(255,255,255,0.1)",
              backgroundColor: item.active
                ? "rgba(255,255,255,0.08)"
                : "rgba(255,255,255,0.03)",
            }}
            transition={{ duration: 0.3 }}
            className="rounded-2xl border p-3 text-center sm:p-4"
          >
            <div className="mb-2 flex items-center justify-center gap-1.5">
              <Icon size={15} className={item.color} />
              <span className="text-[10px] font-bold tracking-wider text-slate-400 sm:text-xs">
                {item.label}
              </span>
            </div>

            <motion.p
              key={item.score}
              initial={{ scale: 1.3, opacity: 0.5 }}
              animate={{ scale: 1, opacity: 1 }}
              className={`text-3xl font-black sm:text-4xl ${item.color}`}
            >
              {item.score}
            </motion.p>

            {item.active && (
              <div className="mt-2 text-[10px] font-semibold text-cyan-300">
                YOUR TURN
              </div>
            )}
          </motion.div>
        );
      })}
    </div>
  );
}
