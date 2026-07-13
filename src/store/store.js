import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../features/authSlice";
import listingsReducer from "../features/listingsSlice";
import chatReducer from "../features/chatSlice";
import filtersReducer from "../features/filtersSlice";

/**
 * CampusKart Redux Store
 * Combines auth, listings, chat, and filters slices.
 * Firebase/Cloudinary integration can be wired via async thunks in each slice.
 */
const store = configureStore({
  reducer: {
    auth: authReducer,
    listings: listingsReducer,
    chat: chatReducer,
    filters: filtersReducer,
  },
});

export default store;
