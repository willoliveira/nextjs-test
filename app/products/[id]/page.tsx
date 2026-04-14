import Container from "@mui/material/Container";
import { MainLayout } from "@/components/layout/MainLayout/MainLayout";
import { ProductDetail } from "@/features/ProductDetail/ProductDetail";
import Typography from "@mui/material/Typography";

export default function Home() {
  return (
    <MainLayout>
      <Container maxWidth="lg">
        <Typography
          variant="h4"
          component="h1"
          sx={{ fontWeight: 600, marginBottom: "16px" }}
        >
          Produto
          <ProductDetail />
        </Typography>
      </Container>
    </MainLayout>
  );
}
