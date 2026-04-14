import { renderWithProviders, screen } from "@/lib/test-utils";
import Home from "@/app/page";

describe("Home page", () => {
  it("renders main heading", () => {
    renderWithProviders(<Home />);
    expect(
      screen.getByRole("heading", {
        name: /Next.js \+ MUI \+ TanStack Query/i,
      }),
    ).toBeInTheDocument();
  });
});
