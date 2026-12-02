
export type Player = "X" | "O";

export type Cell = Player | null;

export type Board = Cell[];

export type GameResult = {
  winner: Player | null;
  winningLine: number[] | null;
  isDraw: boolean;
};

export const WINNING_COMBINATIONS: number[][] = [
  [0, 1, 2], // Top row
  [3, 4, 5], // Middle row
  [6, 7, 8], // Bottom row
  [0, 3, 6], // Left column
  [1, 4, 7], // Middle column
  [2, 5, 8], // Right column
  [0, 4, 8], // Diagonal
  [2, 4, 6], // Reverse diagonal
];

export function getGameResult(board: Board): GameResult {
  for (const combination of WINNING_COMBINATIONS) {
    const [a, b, c] = combination;

    if (
      board[a] &&
      board[a] === board[b] &&
      board[a] === board[c]
    ) {
      return {
        winner: board[a],
        winningLine: combination,
        isDraw: false,
      };
    }
  }

  const isDraw = board.every((cell) => cell !== null);

  return {
    winner: null,
    winningLine: null,
    isDraw,
  };
}

export function getNextPlayer(currentPlayer: Player): Player {
  return currentPlayer === "X" ? "O" : "X";
}

export function createEmptyBoard(): Board {
  return Array(9).fill(null);
}
