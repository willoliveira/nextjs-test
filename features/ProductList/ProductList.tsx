"use client";

import Grid from "@mui/material/Grid";
import { useProductsPagination } from "./hooks/useProductsPagination/useProductsPagination";
import { ProductCard } from "./components/ProductCard";
import { ProductListCard } from "./ProductList.styles";

export function ProductList() {
  const { data } = useProductsPagination({
    limit: 10,
    sort: "asc",
  });

  return (
    <ProductListCard>
      <Grid container spacing={2}>
        {data?.map((product) => (
          <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }} key={product.id}>
            <ProductCard product={product} />
          </Grid>
        ))}
      </Grid>
    </ProductListCard>
  );
}
