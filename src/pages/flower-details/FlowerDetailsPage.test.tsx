import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Route, Routes } from "react-router-dom";
import FlowerDetailsPage from "./FlowerDetailsPage";
import { renderWithProviders } from "../../test/renderWithProviders";

describe("FlowerDetailsPage", () => {
  it("показує інформацію про товар", () => {
    renderWithProviders(
      <Routes>
        <Route path="/flowers/:id" element={<FlowerDetailsPage />} />
      </Routes>,
      { route: "/flowers/3" }
    );

    expect(screen.getByRole("heading", { name: "Композиція «Весняний настрій»" })).toBeInTheDocument();
    expect(screen.getByText(/Категорія: Композиції/)).toBeInTheDocument();
    expect(screen.getByText(/Ціна: 1250 грн/)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Замовити" })).toBeInTheDocument();
  });

  it("додає товар в кошик при натисканні кнопки Замовити", async () => {
    const user = userEvent.setup();

    renderWithProviders(
      <Routes>
        <Route path="/flowers/:id" element={<FlowerDetailsPage />} />
      </Routes>,
      { route: "/flowers/3" }
    );

    await user.click(screen.getByRole("button", { name: "Замовити" }));

    expect(screen.getByText("Товар додано в кошик")).toBeInTheDocument();
  });
});
