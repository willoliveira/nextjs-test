import Container from "@mui/material/Container";
import { MainLayout } from "@/components/layout/MainLayout/MainLayout";
import { ProductDetail } from "@/features/ProductDetail/ProductDetail";
import ArrowBackIcon from "@mui/icons-material/ArrowBackIosNew";
import { Icon } from "@mui/material";
import Link from "next/link";

export default function ProductDetailPage() {
  return (
    <MainLayout>
      <Container maxWidth="lg">
        <Link
          href="/products"
          style={{
            fontWeight: 600,
            marginBottom: "16px",
            display: "flex",
            alignItems: "center",
            textDecoration: "none",
            gap: 1,
          }}
        >
          <Icon component={ArrowBackIcon} fontSize="small" />
          Voltar
        </Link>
        <ProductDetail />
      </Container>
    </MainLayout>
  );
}
