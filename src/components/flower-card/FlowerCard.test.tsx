import { screen } from "@testing-library/react";
import { flowersMock } from "../../data/flowers.mock";
import FlowerCard from "./FlowerCard";
import { renderWithProviders } from "../../test/renderWithProviders";

describe("FlowerCard", () => {
  it("містить кнопки Детальніше і Купити", () => {
    renderWithProviders(<FlowerCard flower={flowersMock[0]} />);

    const detailsLink = screen.getByRole("link", { name: "Детальніше" });
    const buyButton = screen.getByRole("button", { name: "Купити" });
    const titleAndImageLinks = screen.getAllByRole("link", {
      name: "Букет троянд «Ніжність»",
    });

    expect(detailsLink).toBeInTheDocument();
    expect(detailsLink).toHaveAttribute("href", "/flowers/1");
    expect(buyButton).toBeInTheDocument();
    expect(titleAndImageLinks).toHaveLength(2);
  });
});
