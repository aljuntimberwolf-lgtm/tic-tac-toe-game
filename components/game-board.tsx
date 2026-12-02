
"use client";

import { motion, AnimatePresence } from "motion/react";
import GameCell from "./game-cell";
import type { Board } from "@/lib/game-logic";

interface GameBoardProps {
  board: Board;
  winningLine: number[] | null;
  isGameOver: boolean;
  onCellClick: (index: number) => void;
}

const WINNING_LINE_COORDINATES: Record<
  string,
  { x1: number; y1: number; x2: number; y2: number }
> = {
  "0,1,2": { x1: 50, y1: 50, x2: 250, y2: 50 },
  "3,4,5": { x1: 50, y1: 150, x2: 250, y2: 150 },
  "6,7,8": { x1: 50, y1: 250, x2: 250, y2: 250 },
  "0,3,6": { x1: 50, y1: 50, x2: 50, y2: 250 },
  "1,4,7": { x1: 150, y1: 50, x2: 150, y2: 250 },
  "2,5,8": { x1: 250, y1: 50, x2: 250, y2: 250 },
  "0,4,8": { x1: 50, y1: 50, x2: 250, y2: 250 },
  "2,4,6": { x1: 250, y1: 50, x2: 50, y2: 250 },
};

export default function GameBoard({
  board,
  winningLine,
  isGameOver,
  onCellClick,
}: GameBoardProps) {
  const winningKey = winningLine?.join(",");
  const coordinates = winningKey
    ? WINNING_LINE_COORDINATES[winningKey]
    : null;

  return (
    <div className="relative mx-auto w-full max-w-[420px]">
      <div
        className="grid grid-cols-3 gap-3 sm:gap-4"
        role="group"
        aria-label="Tic-Tac-Toe game board"
      >
        {board.map((value, index) => (
          <GameCell
            key={index}
            value={value}
            index={index}
            isWinning={winningLine?.includes(index) ?? false}
            disabled={isGameOver || value !== null}
            onClick={onCellClick}
          />
        ))}
      </div>

      <AnimatePresence>
        {coordinates && (
          <motion.svg
            key={winningKey}
            viewBox="0 0 300 300"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
          >
            <motion.line
              x1={coordinates.x1}
              y1={coordinates.y1}
              x2={coordinates.x2}
              y2={coordinates.y2}
              stroke="#34d399"
              strokeWidth="5"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{
                pathLength: {
                  duration: 0.65,
                  ease: "easeOut",
                },
                opacity: { duration: 0.2 },
              }}
              style={{
                filter:
                  "drop-shadow(0 0 5px #34d399) drop-shadow(0 0 12px #34d399)",
              }}
            />
          </motion.svg>
        )}
      </AnimatePresence>
    </div>
  );
}
