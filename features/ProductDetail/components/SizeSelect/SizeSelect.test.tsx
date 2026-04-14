import { renderWithProviders, screen } from "@/lib/test-utils";
import { fireEvent } from "@testing-library/react";
import { SizeSelect } from "./SizeSelect";

describe("SizeSelect", () => {
  it("renders size label and all size options", () => {
    renderWithProviders(<SizeSelect />);
    expect(screen.getByText("Tamanho")).toBeInTheDocument();
    expect(screen.getByRole("radio", { name: "P" })).toBeInTheDocument();
    expect(screen.getByRole("radio", { name: "M" })).toBeInTheDocument();
    expect(screen.getByRole("radio", { name: "G" })).toBeInTheDocument();
    expect(screen.getByRole("radio", { name: "GG" })).toBeInTheDocument();
  });

  it("selects M by default", () => {
    renderWithProviders(<SizeSelect />);
    expect(screen.getByRole("radio", { name: "M" })).toHaveAttribute(
      "aria-checked",
      "true",
    );
  });

  it("updates selection when another size is clicked", () => {
    renderWithProviders(<SizeSelect />);
    fireEvent.click(screen.getByRole("radio", { name: "G" }));
    expect(screen.getByRole("radio", { name: "G" })).toHaveAttribute(
      "aria-checked",
      "true",
    );
    expect(screen.getByRole("radio", { name: "M" })).toHaveAttribute(
      "aria-checked",
      "false",
    );
  });
});
