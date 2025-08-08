import axios from "axios";
import { API_KEY, BASE_URL } from "../config";

const tmdbApi = {
  fetchPopular: async () => {
    const res = await axios.get(`${BASE_URL}/movie/popular?api_key=${API_KEY}`);
    return res.data;
  },
  searchMovies: async (query) => {
    const res = await axios.get(
      `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${query}`
    );
    return res.data;
  },
};


export default tmdbApi;
