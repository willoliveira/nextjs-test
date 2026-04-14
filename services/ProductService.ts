import {
  GetProductsPaginationParams,
  Product,
} from "@/features/ProductList/types";
import { Api } from "@/lib/Api";

function getProducts({
  limit = 10,
  sort = "asc",
}: GetProductsPaginationParams) {
  return Api.get<Product[]>(`products?limit=${limit}&sort=${sort}`);
}

function getProductDetail(id: string) {
  return Api.get<Product>(`products/${id}`);
}

export const ProductService = {
  getProducts,
  getProductDetail,
};
