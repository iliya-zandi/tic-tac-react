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
      <h1 className="title text-3xl md:text-5xl font-extrabold mt-14">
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
