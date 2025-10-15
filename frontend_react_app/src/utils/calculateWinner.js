 // PUBLIC_INTERFACE
 export function calculateWinner(squares) {
   /**
    * Determine the winner for a standard 3x3 Tic Tac Toe board.
    * Returns:
    *   { winner: 'X'|'O', line: [a,b,c] } when a winner exists
    *   null when no winner
    */
   const lines = [
     [0, 1, 2],
     [3, 4, 5],
     [6, 7, 8],
     [0, 3, 6],
     [1, 4, 7],
     [2, 5, 8],
     [0, 4, 8],
     [2, 4, 6],
   ];
   for (let i = 0; i < lines.length; i += 1) {
     const [a, b, c] = lines[i];
     if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
       return { winner: squares[a], line: [a, b, c] };
     }
   }
   return null;
 }
