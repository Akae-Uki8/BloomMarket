import { configureStore, type PreloadedState } from "@reduxjs/toolkit";
import { render } from "@testing-library/react";
import type { ReactElement } from "react";
import { Provider } from "react-redux";
import { MemoryRouter } from "react-router-dom";
import cartReducer from "../store/cartSlice";
import flowersReducer from "../store/flowersSlice";
import type { RootState } from "../app/store";

interface RenderOptions {
  preloadedState?: PreloadedState<RootState>;
  route?: string;
}

export function createTestStore(preloadedState?: PreloadedState<RootState>) {
  return configureStore({
    reducer: {
      cart: cartReducer,
      flowers: flowersReducer,
    },
    preloadedState,
  });
}

export function renderWithProviders(
  ui: ReactElement,
  { preloadedState, route = "/" }: RenderOptions = {}
) {
  const testStore = createTestStore(preloadedState);

  return {
    store: testStore,
    ...render(
      <Provider store={testStore}>
        <MemoryRouter initialEntries={[route]}>{ui}</MemoryRouter>
      </Provider>
    ),
  };
}
