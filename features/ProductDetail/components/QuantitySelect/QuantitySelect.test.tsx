import { renderWithProviders, screen } from "@/lib/test-utils";
import { fireEvent } from "@testing-library/react";
import { QuantitySelect } from "./QuantitySelect";

describe("QuantitySelect", () => {
  it("renders quantity label", () => {
    renderWithProviders(<QuantitySelect />);
    expect(screen.getByText("Quantidade")).toBeInTheDocument();
  });

  it("starts at quantity one", () => {
    renderWithProviders(<QuantitySelect />);
    expect(screen.getByText("1")).toBeInTheDocument();
  });

  it("increments quantity when plus is clicked", () => {
    renderWithProviders(<QuantitySelect />);
    fireEvent.click(screen.getByRole("button", { name: "Aumentar quantidade" }));
    expect(screen.getByText("2")).toBeInTheDocument();
  });

  it("decrements quantity when minus is clicked after increment", () => {
    renderWithProviders(<QuantitySelect />);
    fireEvent.click(screen.getByRole("button", { name: "Aumentar quantidade" }));
    fireEvent.click(screen.getByRole("button", { name: "Diminuir quantidade" }));
    expect(screen.getByText("1")).toBeInTheDocument();
  });

  it("does not go below one", () => {
    renderWithProviders(<QuantitySelect />);
    fireEvent.click(screen.getByRole("button", { name: "Diminuir quantidade" }));
    expect(screen.getByText("1")).toBeInTheDocument();
  });
});
