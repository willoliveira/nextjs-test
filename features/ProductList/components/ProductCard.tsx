import { Product } from "@/features/ProductList/types";
import Button from "@mui/material/Button";
import {
  Description,
  ProductCardContainer,
  ProductCardImageContainer,
  Title,
} from "./ProductCard.styles";
import { useRouter } from "next/navigation";

export function ProductCard({ product }: { product: Product }) {
  const router = useRouter();

  const handleClick = () => {
    router.push(`/products/${product.id}`);
  };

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
      <Button variant="contained" color="info" fullWidth onClick={handleClick}>
        Ver mais
      </Button>
    </ProductCardContainer>
  );
}
