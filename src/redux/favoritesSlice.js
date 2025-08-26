import { createSlice } from "@reduxjs/toolkit";

const favoritesSlice = createSlice({
  name: "favorites",
  initialState: [],
  reducers: {
    addFavorite: (state, action) => {
      if (!state.find(album => album.title === action.payload.title)) {
        state.push(action.payload);
      }
    },
    removeFavorite: (state, action) => {
      return state.filter(album => album.title !== action.payload.title);
    },
  },
});

export const { addFavorite, removeFavorite } = favoritesSlice.actions;
export default favoritesSlice.reducer;
