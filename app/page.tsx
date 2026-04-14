import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";

export default function Home() {
  return (
    <Box
      component="main"
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        bgcolor: "grey.50",
      }}
    >
      <Container maxWidth="sm">
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            gap: 3,
          }}
        >
          <Typography variant="h4" component="h1" sx={{ fontWeight: 600 }}>
            Next.js + MUI + TanStack Query
          </Typography>
          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column", sm: "row" },
              gap: 2,
            }}
          >
            <Button
              component="a"
              href="https://vercel.com"
              variant="contained"
              target="_blank"
              rel="noopener noreferrer"
            >
              Vercel
            </Button>
            <Button
              component="a"
              href="https://nextjs.org/docs"
              variant="outlined"
            >
              Documentação Next.js
            </Button>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
