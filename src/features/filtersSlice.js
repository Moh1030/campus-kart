import { createSlice } from "@reduxjs/toolkit";

/**
 * Filters Slice
 * Manages search, category, price, condition, distance, and sort filters.
 * Connected to the SearchResults page sidebar from Stitch.
 */
const initialState = {
  searchQuery: "Organic Chemistry",
  categories: ["Textbooks"],
  priceRange: { min: null, max: null },
  conditions: ["New"],
  distance: 5,
  sortBy: "newest",
  resultCount: 24,
  locationLabel: "North Campus",
};

const filtersSlice = createSlice({
  name: "filters",
  initialState,
  reducers: {
    setSearchQuery(state, action) {
      state.searchQuery = action.payload;
    },
    toggleCategory(state, action) {
      const cat = action.payload;
      const idx = state.categories.indexOf(cat);
      if (idx >= 0) {
        state.categories.splice(idx, 1);
      } else {
        state.categories.push(cat);
      }
    },
    setPriceRange(state, action) {
      state.priceRange = action.payload;
    },
    toggleCondition(state, action) {
      const cond = action.payload;
      const idx = state.conditions.indexOf(cond);
      if (idx >= 0) {
        state.conditions.splice(idx, 1);
      } else {
        state.conditions.push(cond);
      }
    },
    setDistance(state, action) {
      state.distance = action.payload;
    },
    setSortBy(state, action) {
      state.sortBy = action.payload;
    },
    clearAllFilters(state) {
      state.categories = [];
      state.priceRange = { min: null, max: null };
      state.conditions = [];
      state.distance = 10;
      state.sortBy = "newest";
    },
  },
});

export const {
  setSearchQuery,
  toggleCategory,
  setPriceRange,
  toggleCondition,
  setDistance,
  setSortBy,
  clearAllFilters,
} = filtersSlice.actions;
export default filtersSlice.reducer;
