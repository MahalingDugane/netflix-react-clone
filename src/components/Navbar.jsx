import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">

      <Link to="/" className="logo">
        NETFLIX
      </Link>

      <div className="nav-links">

        <Link to="/">
          Home
        </Link>

        <Link to="/tv-shows">
          TV Shows
        </Link>

        <Link to="/movies">
          Movies
        </Link>

        <Link to="/my-list">
          My List
        </Link>

        <Link to="/login">
          Login
        </Link>

      </div>

    </nav>
  );
}

export default Navbar;