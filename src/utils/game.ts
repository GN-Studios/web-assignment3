export type Player = "X" | "O";
export type Cell = Player | null;
export type Board = Cell[]; // length 9

const LINES: number[][] = [
  [0, 1, 2], // rows
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6], // cols
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8], // diagonals
  [2, 4, 6],
];

export const calculateWinner = (
  board: Board
): { winner: Player | null; line: number[] | null } => {
  for (const line of LINES) {
    const [a, b, c] = line;

    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { winner: board[a], line };
    }
  }

  return { winner: null, line: null };
};

export const isDraw = (board: Board): boolean =>
  board.every((cell) => cell !== null);
