# Tic-Tac-Toe Game

A modern, interactive two-player Tic-Tac-Toe game built with Next.js, React, and TypeScript. Play with a friend, track scores, and enjoy animated moves, sound effects, and a responsive interface.

## Live Demo

Play Tic-Tac-Toe: https://tic-tac-toe-game-alpha-jade.vercel.app/

## GitHub Repository

View Source Code https://github.com/aljuntimberwolf-lgtm/tic-tac-toe-game

## Features

- Two-player gameplay (X and O).
- Automatic winner detection.
- Draw detection.
- Animated player moves.
- Animated winning-line highlight.
- Scoreboard for X, O, and draws.
- Sound effects for moves, wins, and draws.
- Sound on/off toggle.
- Winner and draw result modal.
- New Game button that preserves scores.
- Reset Score button.
- Confetti celebration when a player wins.
- Responsive desktop and mobile layout.

## Tech Stack

| Technology | Purpose |
|---|---|
| Next.js | React framework |
| React | User interface |
| TypeScript | Type safety |
| Tailwind CSS | Styling |
| Motion for React | Animations |
| Lucide React | Icons |
| Canvas Confetti | Win celebration |
| Web Audio API | Sound effects |
| Vercel | Deployment |

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/aljuntimberwolf-lgtm/tic-tac-toe-game.git
   ```

2. Navigate to the project:

   ```bash
   cd tic-tac-toe-game
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Run the development server:

   ```bash
   npm run dev
   ```

5. Open http://localhost:3000 in your browser.

## How to Play

1. Player X starts the game.
2. Players take turns selecting an empty cell.
3. The first player to align three marks horizontally, vertically, or diagonally wins.
4. If all nine cells are filled without a winner, the game ends in a draw.
5. Select **New Game** to restart while keeping the scores.
6. Select **Reset Score** to clear all scores.

## Project Structure

```text
tic-tac-toe-game/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── game-board.tsx
│   ├── game-cell.tsx
│   ├── game-scoreboard.tsx
│   ├── game-status.tsx
│   └── winner-modal.tsx
├── lib/
│   ├── game-logic.ts
│   └── game-sounds.ts
├── public/
├── package.json
└── README.md
```

## Deployment

Deployed using Vercel.

**Live Application:**  
https://tic-tac-toe-game-alpha-jade.vercel.app/

---

