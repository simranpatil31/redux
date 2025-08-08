// src/pages/Favourites.jsx
import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeFavourite } from "../features/favourites/favouritesSlice";
import { IMAGE_BASE_URL } from "../config";
import "../styles/favourites.css";
// Favourites.jsx
import "../styles/favourites.css";
import "../styles/movielist.css";
import "../styles/moviecard.css";

function Favourites() {
  const favourites = useSelector((state) => state.favourites);
  const dispatch = useDispatch();

  if (favourites.length === 0) {
    return <p className="empty">No favourites yet! Add some cute movies 💕</p>;
  }

  return (
    <div className="favourites-page">
      <h2>Your Favourites</h2>
      <div className="movie-grid">
        {favourites.map((movie) => (
          <div className="movie-card" key={movie.id}>
            <img
              src={
                movie.poster_path
                  ? `${IMAGE_BASE_URL}${movie.poster_path}`
                  : "https://via.placeholder.com/300x450?text=No+Image"
              }
              alt={movie.title}
            />
            <h3>{movie.title}</h3>
            <button onClick={() => dispatch(removeFavourite(movie.id))}>
              ❌ Remove
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Favourites;
