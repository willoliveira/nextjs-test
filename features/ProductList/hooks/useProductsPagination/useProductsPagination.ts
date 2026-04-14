import { ProductService } from "@/services/ProductService";
import { useQuery } from "@tanstack/react-query";
import { GetProductsPaginationParams } from "@/features/ProductList/types";

export const useProductsPagination = ({
  limit,
  sort,
}: GetProductsPaginationParams) =>
  useQuery({
    queryKey: ["products", limit, sort],
    queryFn: () => ProductService.getProducts({ limit, sort }),
  });
