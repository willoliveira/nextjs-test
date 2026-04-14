import { fireEvent, renderWithProviders, screen } from "@/lib/test-utils";
import type { Product } from "@/features/ProductList/types";
import { ProductCard } from "./ProductCard";

const router = {
  push: jest.fn(),
};

jest.mock("next/navigation", () => ({
  useRouter: () => router,
}));

function buildProduct(overrides: Partial<Product> = {}): Product {
  return {
    id: 1,
    title: "Test product",
    price: 9.99,
    description: "A short description for testing.",
    category: "electronics",
    image: "https://example.com/image.png",
    rating: { rate: 4.5, count: 10 },
    ...overrides,
  };
}

describe("ProductCard", () => {
  it("renders product title", () => {
    const product = buildProduct({ title: "Wireless Mouse" });
    renderWithProviders(<ProductCard product={product} />);
    expect(
      screen.getByRole("heading", { name: "Wireless Mouse" }),
    ).toBeInTheDocument();
  });

  it("renders product description when provided", () => {
    const product = buildProduct({
      description: "Full product description text.",
    });
    renderWithProviders(<ProductCard product={product} />);
    expect(
      screen.getByText("Full product description text."),
    ).toBeInTheDocument();
  });

  it("renders placeholder when description is empty", () => {
    const product = buildProduct({ description: "" });
    renderWithProviders(<ProductCard product={product} />);
    expect(screen.getByText("Sem descrição")).toBeInTheDocument();
  });

  it("renders image with src and alt from product", () => {
    const product = buildProduct({
      title: "USB Cable",
      image: "https://fakestoreapi.com/img/cable.png",
    });
    renderWithProviders(<ProductCard product={product} />);
    const img = screen.getByRole("img", { name: "USB Cable" });
    expect(img).toHaveAttribute(
      "src",
      "https://fakestoreapi.com/img/cable.png",
    );
  });

  it("renders call-to-action button", () => {
    renderWithProviders(<ProductCard product={buildProduct()} />);
    expect(
      screen.getByRole("button", { name: "Ver mais" }),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Ver mais" }));
    expect(router.push).toHaveBeenCalledWith("/products/1");
  });
});
