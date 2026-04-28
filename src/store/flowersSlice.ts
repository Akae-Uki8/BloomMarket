import { createSelector, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { flowersMock } from "../data/flowers.mock";
import type { RootState } from "../app/store";
import type { Flower } from "../types/flower";

export type SortOrder = "default" | "asc" | "desc";

interface FlowersState {
  items: Flower[];
  searchQuery: string;
  selectedCategory: string;
  minPrice: string;
  maxPrice: string;
  inStockOnly: boolean;
  minRating: number;
  sortOrder: SortOrder;
  loading: boolean;
}

const initialState: FlowersState = {
  items: flowersMock,
  searchQuery: "",
  selectedCategory: "",
  minPrice: "",
  maxPrice: "",
  inStockOnly: false,
  minRating: 0,
  sortOrder: "default",
  loading: true,
};

const flowersSlice = createSlice({
  name: "flowers",
  initialState,
  reducers: {
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
    },
    setSelectedCategory: (state, action: PayloadAction<string>) => {
      state.selectedCategory = action.payload;
    },
    setMinPrice: (state, action: PayloadAction<string>) => {
      state.minPrice = action.payload;
    },
    setMaxPrice: (state, action: PayloadAction<string>) => {
      state.maxPrice = action.payload;
    },
    setInStockOnly: (state, action: PayloadAction<boolean>) => {
      state.inStockOnly = action.payload;
    },
    setMinRating: (state, action: PayloadAction<number>) => {
      state.minRating = action.payload;
    },
    setSortOrder: (state, action: PayloadAction<SortOrder>) => {
      state.sortOrder = action.payload;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    resetFilters: (state) => {
      state.searchQuery = "";
      state.selectedCategory = "";
      state.minPrice = "";
      state.maxPrice = "";
      state.inStockOnly = false;
      state.minRating = 0;
      state.sortOrder = "default";
    },
  },
});

export const {
  setSearchQuery,
  setSelectedCategory,
  setMinPrice,
  setMaxPrice,
  setInStockOnly,
  setMinRating,
  setSortOrder,
  setLoading,
  resetFilters,
} = flowersSlice.actions;

export const selectAllFlowers = (state: RootState) => state.flowers.items;
export const selectLoading = (state: RootState) => state.flowers.loading;
export const selectSearchQuery = (state: RootState) => state.flowers.searchQuery;
export const selectSelectedCategory = (state: RootState) =>
  state.flowers.selectedCategory;
export const selectMinPrice = (state: RootState) => state.flowers.minPrice;
export const selectMaxPrice = (state: RootState) => state.flowers.maxPrice;
export const selectInStockOnly = (state: RootState) => state.flowers.inStockOnly;
export const selectMinRating = (state: RootState) => state.flowers.minRating;
export const selectSortOrder = (state: RootState) => state.flowers.sortOrder;

export const selectFilteredFlowers = createSelector(
  [
    selectAllFlowers,
    selectSearchQuery,
    selectSelectedCategory,
    selectMinPrice,
    selectMaxPrice,
    selectInStockOnly,
    selectMinRating,
    selectSortOrder,
  ],
  (
    items,
    searchQuery,
    selectedCategory,
    minPrice,
    maxPrice,
    inStockOnly,
    minRating,
    sortOrder
  ) => {
    const normalizedQuery = searchQuery.trim().toLowerCase();
    const minPriceValue = Number(minPrice);
    const maxPriceValue = Number(maxPrice);
    const hasMinPrice = minPrice.trim().length > 0 && !Number.isNaN(minPriceValue);
    const hasMaxPrice = maxPrice.trim().length > 0 && !Number.isNaN(maxPriceValue);

    let result = items.filter((flower) => {
      const matchByTitle =
        normalizedQuery.length === 0 ||
        flower.title.toLowerCase().includes(normalizedQuery);
      const matchByCategory =
        selectedCategory.length === 0 || flower.category === selectedCategory;
      const matchByMinPrice = !hasMinPrice || flower.price >= minPriceValue;
      const matchByMaxPrice = !hasMaxPrice || flower.price <= maxPriceValue;
      const matchByStock = !inStockOnly || flower.inStock;
      const matchByRating = flower.rating >= minRating;

      return (
        matchByTitle &&
        matchByCategory &&
        matchByMinPrice &&
        matchByMaxPrice &&
        matchByStock &&
        matchByRating
      );
    });

    if (sortOrder === "asc") {
      result = [...result].sort((a, b) => a.price - b.price);
    }

    if (sortOrder === "desc") {
      result = [...result].sort((a, b) => b.price - a.price);
    }

    return result;
  }
);

export default flowersSlice.reducer;
