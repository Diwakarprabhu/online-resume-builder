import { useState } from "react";
import { Link } from "react-router-dom";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="logo">
        Resume<span>Craft</span>
      </div>

      <button
        className="hamburger"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? "✕" : "☰"}
      </button>

      <div className={`nav-links ${menuOpen ? "nav-active" : ""}`}>
        <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
        <Link to="/templates" onClick={() => setMenuOpen(false)}>Templates</Link>
        <Link to="/login" onClick={() => setMenuOpen(false)}>Login</Link>
        <Link
          to="/register"
          className="nav-btn"
          onClick={() => setMenuOpen(false)}
        >
          Get Started
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;