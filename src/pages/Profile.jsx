// src/pages/Profile.jsx
import React from "react";
import { useSelector } from "react-redux";
import { IMAGE_BASE_URL } from "../config";
import "../styles/profile.css";
// Profile.jsx
import "../styles/profile.css";
import "../styles/movielist.css";
import "../styles/moviecard.css";


function Profile() {
  const user = useSelector(state => state.user);
  const favourites = useSelector(state => state.favourites);

  return (
    <div className="profile-page">
      <div className="profile-card">
        {user.avatar ? (
          <img src={user.avatar} alt={user.name} className="avatar-img" />
        ) : (
          <div className="avatar-fallback">🎀</div>
        )}
        <div className="profile-info">
          <h2>{user.name || "Guest User"}</h2>
          {user.bio && <p className="bio">{user.bio}</p>}
          <p>Favourites count: {favourites.length}</p>
        </div>
        
      </div>
<div className="Fav">
      <h3>Your Favourite Movies</h3>
      </div>
      {favourites.length === 0 ? (
        <p className="empty">No favourites yet! Go add some 💕</p>
      ) : (
        <div className="movie-grid">
          {favourites.map(movie => (
            <div className="movie-card" key={movie.id}>
              <img 
                src={movie.poster_path ? `${IMAGE_BASE_URL}${movie.poster_path}` : "https://via.placeholder.com/300x450?text=No+Image"} 
                alt={movie.title} 
              />
              <p>{movie.title}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Profile;
