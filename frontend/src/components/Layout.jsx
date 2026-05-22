import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../state/AuthContext.jsx";

export default function Layout() {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className="app-shell">
      <header className="topbar">
        <Link to="/" className="brand">OnlyFlans</Link>
        <nav className="nav-links">
          <NavLink to="/creators">Creadores</NavLink>
          {user?.role === "CREATOR" && <NavLink to="/creator/dashboard">Panel creador</NavLink>}
          {user?.role === "FOLLOWER" && <NavLink to="/follower/dashboard">Panel seguidor</NavLink>}
          {isAuthenticated ? (
            <button className="link-button" onClick={handleLogout}>Salir ({user.name})</button>
          ) : (
            <>
              <NavLink to="/login">Entrar</NavLink>
              <NavLink to="/register">Registro</NavLink>
            </>
          )}
        </nav>
      </header>
      <main className="container">
        <Outlet />
      </main>
    </div>
  );
}
