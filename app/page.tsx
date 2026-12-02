
"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { RotateCcw, Gamepad2, Volume2, VolumeX } from "lucide-react";

import GameBoard from "@/components/game-board";
import GameScoreboard from "@/components/game-scoreboard";
import GameStatus from "@/components/game-status";
import WinnerModal from "@/components/winner-modal";

import {
  createEmptyBoard,
  getGameResult,
  getNextPlayer,
  type Board,
  type Player,
} from "@/lib/game-logic";
import {
  playMoveSound,
  playWinSound,
  playDrawSound,
} from "@/lib/game-sounds";

export default function Home() {
  const [board, setBoard] = useState<Board>(createEmptyBoard);
  const [currentPlayer, setCurrentPlayer] = useState<Player>("X");
  const [isResultModalOpen, setIsResultModalOpen] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  
  const [scores, setScores] = useState({
    X: 0,
    O: 0,
    draws: 0,
  });

  const result = getGameResult(board);
  const isGameOver = result.winner !== null || result.isDraw;

  function handleCellClick(index: number) {
    if (board[index] !== null || isGameOver) return;

    const updatedBoard = [...board];
    updatedBoard[index] = currentPlayer;

    setBoard(updatedBoard);

    if (!isMuted) {
      playMoveSound();
    }

    const gameResult = getGameResult(updatedBoard);

    if (gameResult.winner || gameResult.isDraw) {
      setIsResultModalOpen(true);
    }

    if (gameResult.winner) {
      if (!isMuted) playWinSound();

      setScores((previous) => ({
        ...previous,
        [gameResult.winner!]: previous[gameResult.winner!] + 1,
      }));
    } else if (gameResult.isDraw) {
      if (!isMuted) playDrawSound();

      setScores((previous) => ({
        ...previous,
        draws: previous.draws + 1,
      }));
    } else {
      setCurrentPlayer(getNextPlayer(currentPlayer));
    }
  }

  function handleNewGame() {
    setBoard(createEmptyBoard());
    setCurrentPlayer("X");
    setIsResultModalOpen(false);
  }

  function handleResetScore() {
    handleNewGame();
    setScores({
      X: 0,
      O: 0,
      draws: 0,
    });
  }

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#080b16] px-4 py-12 text-white">
      {/* Background decorations */}
      <div className="pointer-events-none absolute -left-40 -top-40 h-96 w-96 rounded-full bg-cyan-500/10 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-fuchsia-500/10 blur-[120px]" />

      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 w-full max-w-md"
      >
        {/* Header */}
        <header className="mb-8 text-center">
          <div className="mb-4 flex items-center justify-center gap-2">
            <Gamepad2 className="text-cyan-400" size={28} />

            <span className="text-xs font-bold uppercase tracking-[0.3em] text-cyan-400">
              Ultimate Challenge
            </span>
          </div>

          <h1 className="text-4xl font-black tracking-tight sm:text-5xl">
            TIC <span className="text-cyan-400">TAC</span> TOE
          </h1>

          <p className="mt-3 text-sm text-slate-400">
            Two players. One board. One winner.
          </p>
          <button
            type="button"
            onClick={() => setIsMuted((previous) => !previous)}
            aria-label={isMuted ? "Unmute sounds" : "Mute sounds"}
            aria-pressed={isMuted}
            className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm font-medium text-slate-300 transition hover:border-cyan-400/40 hover:text-white"
          >
            {isMuted ? <VolumeX size={17} /> : <Volume2 size={17} />}

            {isMuted ? "Sound Off" : "Sound On"}
          </button>
        </header>

        {/* Scoreboard */}
        <GameScoreboard
          scores={scores}
          currentPlayer={currentPlayer}
        />

        {/* Game Status */}
        <div className="my-5">
          <GameStatus
            currentPlayer={currentPlayer}
            winner={result.winner}
            isDraw={result.isDraw}
          />
        </div>

        {/* Game Board */}
        <GameBoard
          board={board}
          winningLine={result.winningLine}
          isGameOver={isGameOver}
          onCellClick={handleCellClick}
        />
        
        <WinnerModal
          winner={result.winner}
          isDraw={result.isDraw}
          isOpen={isResultModalOpen}
          onPlayAgain={handleNewGame}
          onClose={() => setIsResultModalOpen(false)}
        />

        {/* Controls */}
        <div className="mt-7 flex flex-col gap-3">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            onClick={handleNewGame}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 px-5 py-4 font-bold text-white shadow-lg shadow-cyan-500/20 transition hover:brightness-110"
          >
            <RotateCcw size={18} />
            NEW GAME
          </motion.button>

          <button
            onClick={handleResetScore}
            className="rounded-xl border border-white/10 px-5 py-3 text-sm font-semibold text-slate-400 transition hover:border-white/25 hover:text-white"
          >
            Reset Score
          </button>
        </div>

        <footer className="mt-8 text-center text-xs tracking-wide text-slate-600">
          TIC-TAC-TOE GAME TEST
        </footer>
      </motion.div>
    </main>
  );
}
