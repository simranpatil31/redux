import React from "react";
import { Link } from "react-router-dom";
import SearchBar from "./SearchBar";
import "../styles/navbar.css";
// Navbar.jsx or App.jsx (wherever your navbar is)
import "../styles/navbar.css";


function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-left">
        <Link to="/" className="logo">🎀 SIMMOVIES</Link>
      </div>

      {/* <div className="navbar-center">
        <SearchBar />
      </div> */}

      <div className="navbar-right">
        <Link to="/favourites" className="nav-link">Favourites</Link>
        <Link to="/profile" className="profile-icon">👤</Link>
      </div>
    </nav>
  );
}

export default Navbar;
