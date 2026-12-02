
"use client";

import GameCell from "./game-cell";
import type { Board } from "@/lib/game-logic";

interface GameBoardProps {
  board: Board;
  winningLine: number[] | null;
  isGameOver: boolean;
  onCellClick: (index: number) => void;
}

export default function GameBoard({
  board,
  winningLine,
  isGameOver,
  onCellClick,
}: GameBoardProps) {
  return (
    <div
      className="mx-auto grid w-full max-w-[420px] grid-cols-3 gap-3 sm:gap-4"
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
  );
}
