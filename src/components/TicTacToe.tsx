import * as React from "react";
import { Grid, Paper, Button, Typography, Stack } from "@mui/material";
import { RestartAlt } from "@mui/icons-material";
import {
  type Board,
  type Player,
  calculateWinner,
  isDraw,
} from "../utils/game";

const EMPTY_BOARD: Board = Array(9).fill(null);

export default function TicTacToe() {
  const [board, setBoard] = React.useState<Board>(EMPTY_BOARD);
  const [xIsNext, setXIsNext] = React.useState<boolean>(true);

  const { winner, line } = calculateWinner(board);
  const draw = !winner && isDraw(board);
  const currentPlayer: Player = xIsNext ? "X" : "O";

  const handleClick = (idx: number) => {
    if (winner || board[idx] !== null) return; // ignore if finished or occupied
    const next: Board = [...board];
    next[idx] = currentPlayer;
    setBoard(next);
    setXIsNext(!xIsNext);
  };

  const reset = () => {
    setBoard(EMPTY_BOARD);
    setXIsNext(true);
  };

  const getStatusText = () => {
    if (winner) {
      return `🎉 Player ${winner} wins!`;
    }

    if (draw) {
      return "🤝 It's a draw.";
    }

    return `It's turn ${currentPlayer}`;
  };

  return (
    <Stack spacing={3} alignItems="center">
      <Typography variant="h5" component="div">
        {getStatusText()}
      </Typography>
      <Grid
        container
        spacing={1.5}
        sx={{
          maxWidth: 420,
          width: "100%",
          mx: "auto",
          p: 1,
        }}
      >
        {board.map((cell, idx) => {
          const isWinningCell = line?.includes(idx) ?? false;
          return (
            <Grid size={{ xs: 4 }} key={idx}>
              <Paper
                elevation={isWinningCell ? 6 : 2}
                sx={{
                  border: "1px solid",
                  borderColor: isWinningCell ? "success.main" : "divider",
                  bgcolor: isWinningCell ? "success.light" : "background.paper",
                }}
              >
                <Button
                  fullWidth
                  variant="text"
                  color={isWinningCell ? "success" : "primary"}
                  onClick={() => handleClick(idx)}
                  disableRipple
                  sx={{
                    aspectRatio: "1 / 1", // keeps square cells
                    fontSize: { xs: "2.25rem", sm: "2.75rem" },
                    fontWeight: 700,
                  }}
                >
                  {cell && (
                    <img
                      src={`${
                        cell === "X"
                          ? "/cross.png"
                          : cell === "O"
                          ? "/nought.png"
                          : ""
                      }`}
                      height={"100%"}
                      width={"100%"}
                    />
                  )}
                </Button>
              </Paper>
            </Grid>
          );
        })}
      </Grid>

      <Stack direction="row" spacing={2}>
        <Button
          variant="contained"
          color="primary"
          startIcon={<RestartAlt sx={{ height: "30px", width: "30px" }} />}
          onClick={reset}
          sx={{
            height: "50px",
            width: "200px",
            fontSize: "1.25rem",
          }}
        >
          {winner || draw ? "Play Again" : "Reset"}
        </Button>
      </Stack>
    </Stack>
  );
}
