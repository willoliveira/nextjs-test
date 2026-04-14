import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { renderHook, waitFor } from "@testing-library/react";
import { ProductService } from "@/features/ProductList/services/ProductService";
import { useProductsPagination } from "./useProductsPagination";

function createTestQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: { retry: false },
      mutations: { retry: false },
    },
  });
}

describe("useProductsPagination", () => {
  const wrapper = ({ children }: { children: React.ReactNode }) => {
    const queryClient = createTestQueryClient();
    return (
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    );
  };

  it("fetches products with provided pagination params", async () => {
    const getProductsSpy = jest
      .spyOn(ProductService, "getProducts")
      .mockResolvedValueOnce([
        {
          id: 1,
          title: "Test product",
          price: 9.99,
          description: "A product for testing.",
          category: "electronics",
          image: "https://example.com/image.png",
          rating: { rate: 4.5, count: 10 },
        },
      ]);

    const { result } = renderHook(
      () => useProductsPagination({ limit: 10, sort: "asc" }),
      { wrapper },
    );

    expect(result.current.isPending).toBe(true);

    await waitFor(() => expect(result.current.isSuccess).toBe(true));

    expect(getProductsSpy).toHaveBeenCalledTimes(1);
    expect(getProductsSpy).toHaveBeenCalledWith({ limit: 10, sort: "asc" });
    expect(result.current.data).toHaveLength(1);
    expect(result.current.data?.[0]?.id).toBe(1);
  });

  it("refetches when query params change", async () => {
    const getProductsSpy = jest
      .spyOn(ProductService, "getProducts")
      .mockResolvedValueOnce([])
      .mockResolvedValueOnce([]);

    const { result, rerender } = renderHook(
      ({ limit, sort }: { limit: number; sort: "asc" | "desc" }) =>
        useProductsPagination({ limit, sort }),
      {
        wrapper,
        initialProps: { limit: 5, sort: "asc" },
      },
    );

    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(getProductsSpy).toHaveBeenCalledWith({ limit: 5, sort: "asc" });

    getProductsSpy.mockClear();
    rerender({ limit: 20, sort: "asc" });

    await waitFor(() => expect(getProductsSpy).toHaveBeenCalled());
    for (const [params] of getProductsSpy.mock.calls)
      expect(params).toEqual({ limit: 20, sort: "asc" });
  });
});
