import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { isAdmin, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">
        TOURNAMENT HUB
      </Link>

      <div className="navbar-links">
        <NavLink to="/" end className={({ isActive }) => isActive ? "active" : ""}>
          Home
        </NavLink>
        <NavLink to="/register" className={({ isActive }) => isActive ? "active" : ""}>
          Register
        </NavLink>

        {isAdmin ? (
          <>
            <NavLink to="/admin/dashboard" className={({ isActive }) => isActive ? "active" : ""}>
              Dashboard
            </NavLink>
            <NavLink to="/admin/registrations" className={({ isActive }) => isActive ? "active" : ""}>
              Registrations
            </NavLink>
            <NavLink to="/admin/tournaments" className={({ isActive }) => isActive ? "active" : ""}>
              Manage
            </NavLink>
            <div className="navbar-admin-badge">
              <span className="dot" />
              ADMIN
            </div>
            <button className="nav-link" onClick={handleLogout}>
              Logout
            </button>
          </>
        ) : (
          <NavLink to="/admin/login" className={({ isActive }) => isActive ? "active" : ""}>
            Admin
          </NavLink>
        )}
      </div>
    </nav>
  );
}