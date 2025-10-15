import React from 'react';

/**
 * PUBLIC_INTERFACE
 * Square renders a button representing a cell in the Tic Tac Toe board.
 * Props:
 * - value: 'X' | 'O' | null
 * - onClick: () => void
 * - isWinning: boolean highlight if part of winning line
 * - disabled: boolean disable when occupied or game over
 * - ariaLabel: string for accessibility
 * - nextPlayer: 'X' | 'O' used for hover hint color
 */
function Square({ value, onClick, isWinning, disabled, ariaLabel, nextPlayer }) {
  const classes = [
    'square',
    value === 'X' ? 'val-x' : value === 'O' ? 'val-o' : 'val-empty',
    isWinning ? 'winning' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button
      type="button"
      className={classes}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      title={value ? `Placed ${value}` : `Place ${nextPlayer}`}
    >
      <span className="square-value">{value}</span>
    </button>
  );
}

export default Square;
