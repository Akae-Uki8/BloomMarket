import { act, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import CatalogPage from "./CatalogPage";
import { renderWithProviders } from "../../test/renderWithProviders";

describe("CatalogPage", () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.runOnlyPendingTimers();
    jest.useRealTimers();
  });

  it("показує товари після завершення loading", () => {
    renderWithProviders(<CatalogPage />);

    act(() => {
      jest.advanceTimersByTime(900);
    });

    expect(screen.getByText("Букет троянд «Ніжність»")).toBeInTheDocument();
    expect(screen.getByText("Монобукет тюльпанів")).toBeInTheDocument();
  });

  it("пошук за назвою фільтрує список", async () => {
    const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime });
    renderWithProviders(<CatalogPage />);

    act(() => {
      jest.advanceTimersByTime(900);
    });

    await user.type(
      screen.getByPlaceholderText("Введіть назву квітів"),
      "лаванди"
    );

    expect(screen.getByText("Букет лаванди")).toBeInTheDocument();
    expect(screen.queryByText("Монобукет тюльпанів")).not.toBeInTheDocument();
  });

  it("фільтр категорій показує лише вибрану категорію", async () => {
    const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime });
    renderWithProviders(<CatalogPage />);

    act(() => {
      jest.advanceTimersByTime(900);
    });

    await user.selectOptions(screen.getByLabelText("Категорія"), "Композиції");

    expect(screen.getByText("Композиція «Весняний настрій»")).toBeInTheDocument();
    expect(screen.getByText("Подарунковий бокс з квітами")).toBeInTheDocument();
    expect(screen.queryByText("Букет лаванди")).not.toBeInTheDocument();
  });

  it("розширені фільтри за ціною, рейтингом і наявністю працюють разом", async () => {
    const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime });
    renderWithProviders(<CatalogPage />);

    act(() => {
      jest.advanceTimersByTime(900);
    });

    await user.type(screen.getByLabelText("Ціна від"), "1000");
    await user.type(screen.getByLabelText("Ціна до"), "1300");
    await user.selectOptions(screen.getByLabelText("Рейтинг"), "4.8");
    await user.click(
      screen.getByRole("checkbox", { name: /Лише в наявності/i })
    );

    expect(screen.getByText("Композиція «Весняний настрій»")).toBeInTheDocument();
    expect(screen.queryByText("Орхідея в горщику")).not.toBeInTheDocument();
    expect(screen.queryByText("Подарунковий бокс з квітами")).not.toBeInTheDocument();
  });

  it("кнопка скидання повертає фільтри в початковий стан", async () => {
    const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime });
    renderWithProviders(<CatalogPage />);

    act(() => {
      jest.advanceTimersByTime(900);
    });

    await user.type(screen.getByLabelText("Ціна від"), "1400");

    expect(screen.queryByText("Монобукет тюльпанів")).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Скинути фільтри" }));

    expect(screen.getByText("Монобукет тюльпанів")).toBeInTheDocument();
  });
});
