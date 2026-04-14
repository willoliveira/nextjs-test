"use client";

import { ProductDetailCard } from "./ProductDetail.styles";
import { useParams } from "next/navigation";
import { useProductDetail } from "./hooks/useProductDetail/useProductDetail";
import Typography from "@mui/material/Typography";

export function ProductDetail() {
  const { id } = useParams();
  const { data } = useProductDetail(id as string);

  console.log(data);

  return (
    <ProductDetailCard>
      <Typography variant="h6">{data?.title}</Typography>
    </ProductDetailCard>
  );
}
