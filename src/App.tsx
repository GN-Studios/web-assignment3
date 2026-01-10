import { CssBaseline, AppBar, Toolbar, Typography, Container, Box } from "@mui/material";
import { SportsEsports } from "@mui/icons-material";
import TicTacToe from "./components/TicTacToe";

export default function App() {
  return (
    <>
      <CssBaseline />
      <AppBar position="static" color="secondary" elevation={1}>
        <Toolbar>
          <SportsEsports sx={{ mr: 1 }} />
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            Tic Tac Toe
          </Typography>
        </Toolbar>
      </AppBar>
      <Container maxWidth="sm" sx={{ minHeight: "100vh", py: 4 }}>
        <Box sx={{ my: 4 }}>
          <TicTacToe />
        </Box>
      </Container>
    </>
  );
}
