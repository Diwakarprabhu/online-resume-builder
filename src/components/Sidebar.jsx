import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import "../styles/Sidebar.css";

function Sidebar() {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    const confirmLogout = window.confirm(
      "Are you sure you want to logout?"
    );

    if (confirmLogout) {
      navigate("/login");
    }
  };

  const handleNavigation = () => {
    setMenuOpen(false);
  };

  return (
    <>
      <button
        className="sidebar-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? "✕" : "☰"}
      </button>

      {menuOpen && (
        <div
          className="sidebar-overlay"
          onClick={() => setMenuOpen(false)}
        ></div>
      )}

      <aside className={`sidebar ${menuOpen ? "sidebar-open" : ""}`}>

        <div className="sidebar-logo">
          Resume<span>Craft</span>
        </div>

        <nav className="sidebar-menu">
          <NavLink to="/dashboard" onClick={handleNavigation}>Dashboard</NavLink>
          <NavLink to="/create-resume" onClick={handleNavigation}>Create Resume</NavLink>
          <NavLink to="/my-resumes" onClick={handleNavigation}>My Resumes</NavLink>
          <NavLink to="/templates" onClick={handleNavigation}>Templates</NavLink>
          <NavLink to="/profile" onClick={handleNavigation}>Profile</NavLink>
        </nav>

        <button
          className="sidebar-logout"
          onClick={handleLogout}
        >
          Logout
        </button>

      </aside>
    </>
  );
}

export default Sidebar;