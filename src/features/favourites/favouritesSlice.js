import { createSlice } from "@reduxjs/toolkit";

const favouritesSlice = createSlice({
  name: "favourites",
  initialState: [],
  reducers: {
    addFavourite: (state, action) => {
      console.log(`Action: addFavourite`, action.payload);
      if (!state.find((movie) => movie.id === action.payload.id)) {
        state.push(action.payload);
      }
    },
    removeFavourite: (state, action) => {
      console.log(`Action: removeFavourite`, action.payload);
      return state.filter((movie) => movie.id !== action.payload);
    },
  },
});

export const { addFavourite, removeFavourite } = favouritesSlice.actions;
export default favouritesSlice.reducer;
