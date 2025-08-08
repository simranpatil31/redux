import { configureStore } from "@reduxjs/toolkit";
import moviesReducer from "../features/movies/moviesSlice";
import favouritesReducer from "../features/favourites/favouritesSlice";
import userReducer from "../features/user/userSlice";

export const store = configureStore({
  reducer: {
    movies: moviesReducer,
    favourites: favouritesReducer,
    user: userReducer,
  },
});


export default store;
