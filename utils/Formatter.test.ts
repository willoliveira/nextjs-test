import { formatCurrency } from "./Formatter";

const nbsp = "\u00a0";

describe("formatCurrency", () => {
  it("formats zero in BRL with pt-BR locale", () => {
    expect(formatCurrency(0)).toBe(`R$${nbsp}0,00`);
  });

  it("formats integers with two decimal places", () => {
    expect(formatCurrency(10)).toBe(`R$${nbsp}10,00`);
  });

  it("formats fractional amounts with grouping separators", () => {
    expect(formatCurrency(1234.56)).toBe(`R$${nbsp}1.234,56`);
  });

  it("formats negative values with minus sign prefix", () => {
    expect(formatCurrency(-5)).toBe(`-R$${nbsp}5,00`);
  });
});
