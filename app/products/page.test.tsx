import { renderWithProviders, screen } from "@/lib/test-utils";
import ProductsPage from "@/app/products/page";

describe("Products page", () => {
  it("renders main heading", () => {
    renderWithProviders(<ProductsPage />);
    expect(
      screen.getByRole("heading", {
        name: /Produtos/i,
      }),
    ).toBeInTheDocument();
  });
});
