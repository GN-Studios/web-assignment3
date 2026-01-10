export type Player = "X" | "O";
export type Cell = Player | null;
export type Board = Cell[]; // length 9

export const calculateWinner = (board: Board): { winner: Player | null; line: number[] | null } => {
  return { winner: null, line: null };
};
