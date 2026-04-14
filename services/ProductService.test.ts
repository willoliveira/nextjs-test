import { Api } from "@/lib/Api";
import { ProductService } from "./ProductService";

jest.mock("@/lib/Api", () => ({
  Api: {
    get: jest.fn(),
  },
}));

const mockedGet = jest.mocked(Api.get);

describe("ProductService", () => {
  describe("getProducts", () => {
    beforeEach(() => {
      mockedGet.mockReset();
    });

    it("calls Api.get with limit and sort in the query string", async () => {
      mockedGet.mockResolvedValueOnce([]);

      await ProductService.getProducts({ limit: 15, sort: "desc" });

      expect(mockedGet).toHaveBeenCalledTimes(1);
      expect(mockedGet).toHaveBeenCalledWith("products?limit=15&sort=desc");
    });

    it("uses default sort asc when sort is omitted", async () => {
      mockedGet.mockResolvedValueOnce([]);

      await ProductService.getProducts({ limit: 8 });

      expect(mockedGet).toHaveBeenCalledWith("products?limit=8&sort=asc");
    });
  });

  describe("getProductDetail", () => {
    beforeEach(() => {
      mockedGet.mockReset();
    });

    it("calls Api.get with the product id path", async () => {
      const product = {
        id: 42,
        title: "Item",
        price: 1,
        description: "",
        category: "x",
        image: "",
        rating: { rate: 0, count: 0 },
      };
      mockedGet.mockResolvedValueOnce(product);

      const result = await ProductService.getProductDetail("42");

      expect(mockedGet).toHaveBeenCalledTimes(1);
      expect(mockedGet).toHaveBeenCalledWith("products/42");
      expect(result).toEqual(product);
    });
  });
});
