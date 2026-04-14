import { Product } from "@/features/ProductList/types";
import Button from "@mui/material/Button";
import {
  Description,
  ProductCardContainer,
  ProductCardImageContainer,
  Title,
} from "./ProductCard.styles";

export function ProductCard({ product }: { product: Product }) {
  return (
    <ProductCardContainer>
      <ProductCardImageContainer>
        <img
          src={product.image}
          alt={product.title}
          style={{ width: "100%", maxHeight: "200px", objectFit: "contain" }}
        />
      </ProductCardImageContainer>
      <Title variant="h6">{product.title}</Title>
      <Description variant="body1">
        {product.description || "Sem descrição"}
      </Description>
      <Button variant="contained" color="info" fullWidth>
        Ver mais
      </Button>
    </ProductCardContainer>
  );
}
