import Container from "@mui/material/Container";
import { MainLayout } from "@/components/layout/MainLayout/MainLayout";
import { ProductList } from "@/features/ProductList/ProductList";
import Typography from "@mui/material/Typography";

export default function ProductsPage() {
  return (
    <MainLayout>
      <Container maxWidth="lg">
        <Typography
          variant="h4"
          component="h1"
          sx={{ fontWeight: 600, marginBottom: "16px" }}
        >
          Produtos
        </Typography>
        <ProductList />
      </Container>
    </MainLayout>
  );
}
