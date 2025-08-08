import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import tmdbApi from "../../api/tmdbAPI";

export const fetchPopularMovies = createAsyncThunk(
  "movies/fetchPopular",
  async () => {
    const data = await tmdbApi.fetchPopular();
    return data.results;
  }
);

export const searchMovies = createAsyncThunk(
  "movies/searchMovies",
  async (query) => {
    const data = await tmdbApi.searchMovies(query);
    return data.results;
  }
);

const moviesSlice = createSlice({
  name: "movies",
  initialState: {
    list: [],
    status: "idle",
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchPopularMovies.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchPopularMovies.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.list = action.payload;
      })
      .addCase(fetchPopularMovies.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      })
      .addCase(searchMovies.fulfilled, (state, action) => {
        state.list = action.payload;
      });
  },
});

export default moviesSlice.reducer;
