import { ProductService } from "@/services/ProductService";
import { useQuery } from "@tanstack/react-query";

export const useProductDetail = (id: string) =>
  useQuery({
    queryKey: ["product-detail", id],
    queryFn: () => ProductService.getProductDetail(id),
  });
