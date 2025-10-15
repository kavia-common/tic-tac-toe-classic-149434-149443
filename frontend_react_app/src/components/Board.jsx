import React from 'react';
import Square from './Square';

/**
 * PUBLIC_INTERFACE
 * Board renders a 3x3 grid of Squares.
 * Props:
 * - squares: string[] length 9 with 'X' | 'O' | null
 * - onSquareClick: (index: number) => void
 * - winningLine: number[] indices of winning squares
 * - gameOver: boolean indicating game ended
 * - nextPlayer: 'X' | 'O'
 */
function Board({ squares, onSquareClick, winningLine = [], gameOver, nextPlayer }) {
  const renderSquare = (i) => {
    const value = squares[i];
    const isWinning = winningLine.includes(i);
    return (
      <Square
        key={i}
        value={value}
        onClick={() => onSquareClick(i)}
        isWinning={isWinning}
        disabled={Boolean(value) || gameOver}
        ariaLabel={`Square ${i + 1}, ${value ? value : 'empty'}`}
        nextPlayer={nextPlayer}
      />
    );
  };

  return (
    <div className="board" role="grid" aria-label="Tic Tac Toe board">
      {[0, 1, 2].map((row) => (
        <div className="board-row" role="row" key={row}>
          {[0, 1, 2].map((col) => {
            const index = row * 3 + col;
            return renderSquare(index);
          })}
        </div>
      ))}
    </div>
  );
}

export default Board;
