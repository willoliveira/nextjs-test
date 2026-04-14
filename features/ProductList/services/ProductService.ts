import { GetProductsPaginationParams, Product } from "@/features/product/types";
import { Api } from "@/lib/Api";

function getProducts({
  limit = 10,
  sort = "asc",
}: GetProductsPaginationParams) {
  return Api.get<Product[]>(`products?limit=${limit}&sort=${sort}`);
}

export const ProductService = {
  getProducts,
};
