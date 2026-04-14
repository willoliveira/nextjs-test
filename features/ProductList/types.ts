export interface ProductRating {
  rate: number;
  count: number;
}

export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: ProductRating;
}

export type ProductSort = "asc" | "desc";

export interface GetProductsPaginationParams {
  limit: number;
  sort?: ProductSort;
}
