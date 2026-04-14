import Link from "next/link";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Container from "@mui/material/Container";

export function Header() {
  return (
    <AppBar position="sticky" color="default" elevation={1}>
      <Container maxWidth="lg">
        <Toolbar sx={{ gap: 2 }}>
          <Box
            component={Link}
            href="/"
            sx={{ textDecoration: "none", color: "inherit" }}
          >
            <Typography variant="h6" component="span" sx={{ fontWeight: 600 }}>
              L&Co
            </Typography>
          </Box>
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ display: { xs: "none", sm: "block" } }}
          >
            Teste técnico
          </Typography>
        </Toolbar>
      </Container>
    </AppBar>
  );
}
