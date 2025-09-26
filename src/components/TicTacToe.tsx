/**
 * TicTacToe Component
 * A simple Tic Tac Toe game using React.FC and TypeScript.
 * Renders a 3x3 board, manages turns, checks for winner, and supports reset.
 */

import { useState } from "react";
/**
 * useState hook for managing component state.
 */

import circle from "./../assets/circle.png";
/**
 * Circle image representing the "O" player.
 */

import cross from "./../assets/cross.png";
/**
 * Cross image representing the "X" player.
 */

const TicTacToe: React.FC = (): React.ReactNode => {
  /**
   * State for the board cells.
   * 9-cell array, empty string means empty cell.
   */
  const [board, setBoard] = useState<string[]>(Array(9).fill(""));

  /**
   * Boolean state for tracking turns.
   * true = X's turn, false = O's turn.
   */
  const [xTurn, setXTurn] = useState<boolean>(true);

  /**
   * State for the winner of the game.
   * null = no winner yet.
   */
  const [winner, setWinner] = useState<string | null>(null);

  /**
   * Handles click on a board cell.
   * @param index - Index of the clicked cell.
   */
  const handleClick = (index: number) => {
    if (board[index] !== "" || winner) return; // Ignore if cell filled or game over

    const newBoard = [...board]; // Copy board
    newBoard[index] = xTurn ? "X" : "O"; // Set X or O
    setBoard(newBoard); // Update board state
    setXTurn(!xTurn); // Switch turn

    const winnerPlayer = checkWinner(newBoard); // Check for winner
    if (winnerPlayer) setWinner(winnerPlayer); // Set winner if exists
  };

  /**
   * Checks for a winner on the board.
   * @param board - Current board state
   * @returns "X", "O", or null if no winner
   */
  const checkWinner = (board: string[]): string | null => {
    const lines = [
      [0, 1, 2], // Top row
      [3, 4, 5], // Middle row
      [6, 7, 8], // Bottom row
      [0, 3, 6], // Left column
      [1, 4, 7], // Middle column
      [2, 5, 8], // Right column
      [0, 4, 8], // Diagonal top-left to bottom-right
      [2, 4, 6], // Diagonal top-right to bottom-left
    ];

    for (const [a, b, c] of lines) {
      if (board[a] && board[a] === board[b] && board[a] === board[c]) {
        return board[a]; // Winner found
      }
    }
    return null; // No winner
  };

  /**
   * Resets the game state to initial values.
   */
  const reset = () => {
    setBoard(Array(9).fill(""));
    setXTurn(true);
    setWinner(null);
  };

  return (
    <div className="container">
      {/* Game title and winner display */}
      <h1 className="title text-3xl md:text-5xl font-extrabold mt-14 flex items-center justify-center gap-4">
        <a
          href="https://github.com/iliya-zandi/tic-tac-react"
          target="_blank"
          rel="noopener noreferrer"
          className="cursor-pointer text-white/80 mt-0 sm:mt-2"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="32"
            height="32"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.387.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.756-1.333-1.756-1.09-.744.084-.729.084-.729 1.205.084 1.84 1.236 1.84 1.236 1.07 1.834 2.807 1.304 3.492.997.108-.775.418-1.305.76-1.605-2.665-.3-5.467-1.332-5.467-5.93 0-1.31.468-2.38 1.235-3.22-.123-.303-.535-1.523.117-3.176 0 0 1.008-.322 3.3 1.23a11.5 11.5 0 013.003-.404c1.02.005 2.045.138 3.003.404 2.29-1.552 3.296-1.23 3.296-1.23.654 1.653.242 2.873.12 3.176.77.84 1.233 1.91 1.233 3.22 0 4.61-2.807 5.625-5.48 5.92.43.37.823 1.102.823 2.222 0 1.606-.015 2.898-.015 3.293 0 .32.216.694.825.576C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
          </svg>
        </a>

        {winner ? (
          <span>
            <span
              className={winner === "X" ? "text-[#ffc226]" : "text-primary"}
            >
              {winner}
            </span>{" "}
            Wins!
          </span>
        ) : (
          <span>
            Tic Tac Toe Game in <span className="text-primary">React</span>
          </span>
        )}
      </h1>

      {/* Game board */}
      <div className="board sm:w-xl mt-12 justify-center items-start mx-auto flex flex-wrap gap-x-6 gap-y-6">
        {board.map((cell, index) => (
          <div
            key={index}
            className="boxes cursor-pointer bg-zinc-600/10 rounded-2xl w-32 h-32 flex items-center justify-center"
            onClick={() => handleClick(index)}
          >
            {/* Display X or O */}
            {cell === "X" && (
              <img className="max-w-full h-12" src={cross} alt="X" />
            )}
            {cell === "O" && (
              <img className="max-w-full h-12" src={circle} alt="O" />
            )}
          </div>
        ))}
      </div>

      {/* Reset button */}
      <button
        className="reset cursor-pointer bg-zinc-600/10 w-28 md:w-48 h-16 rounded-2xl mt-12 text-lg font-semibold text-white/90 border-2 border-transparent hover:border-[#26ffcb] transition-colors duration-500"
        onClick={reset}
      >
        Reset
      </button>
    </div>
  );
};

export default TicTacToe;
/**
 * Exports the TicTacToe component as default.
 */
