import { act, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Route, Routes } from "react-router-dom";
import { flowersMock } from "../../data/flowers.mock";
import CartPage from "./CartPage";
import { renderWithProviders } from "../../test/renderWithProviders";

describe("CartPage", () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.runOnlyPendingTimers();
    jest.useRealTimers();
  });

  it("показує порожній стан, якщо кошик пустий", () => {
    renderWithProviders(
      <Routes>
        <Route path="/cart" element={<CartPage />} />
      </Routes>,
      { route: "/cart" }
    );

    expect(screen.getByText("Ваш кошик порожній")).toBeInTheDocument();
  });

  it("оформлює замовлення у тестовому режимі", async () => {
    const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime });

    renderWithProviders(
      <Routes>
        <Route path="/cart" element={<CartPage />} />
      </Routes>,
      {
        route: "/cart",
        preloadedState: {
          cart: {
            items: [{ flower: flowersMock[0], quantity: 2 }],
          },
          flowers: {
            items: flowersMock,
            searchQuery: "",
            selectedCategory: "",
            minPrice: "",
            maxPrice: "",
            inStockOnly: false,
            minRating: 0,
            sortOrder: "default",
            loading: false,
          },
        },
      }
    );

    await user.click(screen.getByRole("button", { name: /оформити замовлення/i }));

    act(() => {
      jest.advanceTimersByTime(1100);
    });

    expect(screen.getByText(/оформлено у тестовому режимі/i)).toBeInTheDocument();
    expect(screen.getByText("Ваш кошик порожній")).toBeInTheDocument();
  });
});
