import React, { useMemo, useState } from 'react';
import Board from './components/Board';
import { calculateWinner } from './utils/calculateWinner';

// PUBLIC_INTERFACE
function App() {
  /** App renders the Tic Tac Toe game with Ocean Professional theme.
   * Manages state: squares, xIsNext, winner, winning line, and draw detection.
   * Renders Status, Board, and Restart button with responsive layout.
   */
  const [squares, setSquares] = useState(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState(true);

  const result = useMemo(() => calculateWinner(squares), [squares]);
  const winner = result?.winner || null;
  const winLine = result?.line || [];
  const isBoardFull = useMemo(() => squares.every(Boolean), [squares]);
  const isDraw = !winner && isBoardFull;

  const currentPlayer = xIsNext ? 'X' : 'O';

  const handleSquareClick = (index) => {
    // Ignore clicks if game over or square occupied
    if (winner || squares[index]) return;

    const next = squares.slice();
    next[index] = currentPlayer;
    setSquares(next);
    setXIsNext(!xIsNext);
  };

  const handleRestart = () => {
    setSquares(Array(9).fill(null));
    setXIsNext(true);
  };

  const statusText = winner
    ? `Winner: ${winner}`
    : isDraw
    ? 'Draw!'
    : `Current turn: ${currentPlayer}`;

  return (
    <div className="app-root">
      <div className="gradient-bg" />
      <main className="container">
        <header className="header">
          <h1 className="title">Tic Tac Toe</h1>
          <p className="subtitle">Two players. One winner. Or a draw.</p>
        </header>

        <section className="game-wrapper">
          <div className="surface card">
            <div className="status" role="status" aria-live="polite">
              <span
                className={`status-pill ${winner ? 'success' : isDraw ? 'neutral' : 'info'}`}
                aria-label={statusText}
              >
                {statusText}
              </span>
            </div>

            <Board
              squares={squares}
              onSquareClick={handleSquareClick}
              winningLine={winLine}
              gameOver={Boolean(winner) || isDraw}
              nextPlayer={currentPlayer}
            />

            <div className="controls">
              <button
                className="btn btn-primary"
                onClick={handleRestart}
                aria-label="Restart game"
              >
                Restart
              </button>
            </div>
          </div>
        </section>

        <footer className="footer">
          <small className="muted">Ocean Professional theme • React 18</small>
        </footer>
      </main>
    </div>
  );
}

export default App;
