import * as React from "react";
import { Grid, Paper, Button, Typography, Stack } from "@mui/material";
import { RestartAlt } from "@mui/icons-material";
import { type Board, calculateWinner, type Player } from "../utils/game";

const EMPTY_BOARD: Board = Array(9).fill(null);

export default function TicTacToe() {
  const [board, setBoard] = React.useState<Board>(EMPTY_BOARD);
  const { line } = calculateWinner(board);
  const currentPlayer: Player = "X";

  const handleClick = (index: number) => {
    const next: Board = [...board];
    next[index] = currentPlayer;
    setBoard(next);
  };

  const reset = () => {};

  return (
    <Stack spacing={3} alignItems="center">
      <Typography variant="h5" component="div">
        {"game status here"}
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
        {board.map((cell, index) => {
          const isWinningCell = line?.includes(index) ?? false;
          return (
            <Grid size={{ xs: 4 }} key={index}>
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
                  onClick={() => handleClick(index)}
                  disableRipple
                  sx={{
                    aspectRatio: "1 / 1",
                    fontSize: { xs: "2.25rem", sm: "2.75rem" },
                    fontWeight: 700,
                  }}
                >
                  {cell ?? ""}
                </Button>
              </Paper>
            </Grid>
          );
        })}
      </Grid>
      <Stack direction="row" spacing={2}>
        <Button variant="contained" color="primary" startIcon={<RestartAlt />} onClick={reset}>
          Reset
        </Button>
      </Stack>
    </Stack>
  );
}
