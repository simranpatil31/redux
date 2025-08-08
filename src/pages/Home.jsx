// src/pages/Home.jsx
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchPopularMovies, searchMovies } from "../features/movies/moviesSlice";
import { addFavourite, removeFavourite } from "../features/favourites/favouritesSlice";
import { IMAGE_BASE_URL } from "../config";
import "../styles/home.css";
// Home.jsx
import "../styles/home.css";
import "../styles/searchbar.css";
import "../styles/movielist.css";
import "../styles/moviecard.css";


function Home() {
  const dispatch = useDispatch();
  const { list: movies, status, error } = useSelector(state => state.movies);
  const favourites = useSelector(state => state.favourites);
  const [query, setQuery] = useState("");

  useEffect(() => {
    dispatch(fetchPopularMovies());
  }, [dispatch]);

  const isFavourite = (id) => favourites.some(movie => movie.id === id);

  const toggleFavourite = (movie) => {
    console.log('toggle')
    if (isFavourite(movie.id)) {
      dispatch(removeFavourite(movie.id));
    } else {
      dispatch(addFavourite(movie));
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) {
      dispatch(searchMovies(query));
    } else {
      dispatch(fetchPopularMovies());
    }
  };

  return (
    <div className="home-page">
      <form onSubmit={handleSearch} className="search-bar">
        <input 
          type="text" 
          placeholder="Search movies..." 
          value={query} 
          onChange={e => setQuery(e.target.value)} 
        />
        <button type="submit">🔍</button>
      </form>

      {status === "loading" && <p>Loading movies...</p>}
      {status === "failed" && <p>Error: {error}</p>}

      <div className="movie-grid">
        {movies.map(movie => (
          <div className="movie-card" key={movie.id}>
            <img 
              src={movie.poster_path ? `${IMAGE_BASE_URL}${movie.poster_path}` : "https://via.placeholder.com/300x450?text=No+Image"} 
              alt={movie.title} 
            />
            <h3>{movie.title}</h3>
            <button onClick={() => toggleFavourite(movie)}>
              {isFavourite(movie.id) ? "💖 Remove Fav" : "🤍 Add Fav"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;
