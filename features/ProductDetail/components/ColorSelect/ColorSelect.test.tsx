import { renderWithProviders, screen } from "@/lib/test-utils";
import { ColorSelect } from "./ColorSelect";

describe("ColorSelect", () => {
  it("renders color label", () => {
    renderWithProviders(<ColorSelect />);
    expect(screen.getByText("Cor")).toBeInTheDocument();
  });

  it("exposes listbox for color selection", () => {
    renderWithProviders(<ColorSelect />);
    expect(screen.getByRole("listbox", { name: "Cor" })).toBeInTheDocument();
  });
});
