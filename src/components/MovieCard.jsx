// import React from "react";
// import { useDispatch, useSelector } from "react-redux";
// import {
//   addFavourite,
//   removeFavourite,
// } from "../features/favourites/favouritesSlice";
// import { IMAGE_BASE_URL } from "../config";
// import "../styles/moviecard.css";

// function MovieCard({ movie }) {
//   console.log("Rendering MovieCard for:", movie.title);
//   const dispatch = useDispatch();
//   const favourites = useSelector((state) => state.favourites);

//   const isFavourite = favourites.some((fav) => fav.id === movie.id);

//   const toggleFavourite = () => {
//     console.log("Toggle favourite function called!");
//     if (isFavourite) {
//       dispatch(removeFavourite(movie.id));
//       console.log(`Removed favorite: ${movie.title}`);
//     } else {
//       dispatch(addFavourite(movie));
//       console.log(`Added favorite: ${movie.title}`);
//     }
//   };

//   return (
//     <div className="movie-card">
//       <img src={`${IMAGE_BASE_URL}${movie.poster_path}`} alt={movie.title} />
//       <h3>{movie.title}</h3>
//       <button onClick={toggleFavourite}>
//         {isFavourite ? "💖 Remove" : "🤍 Add Fav"}
//       </button>
//     </div>
//   );
// }

// export default MovieCard;
