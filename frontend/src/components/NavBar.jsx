import { useState } from "react";
import { Link } from "react-router-dom";
import keycloak from "../auth/keycloak";

function Navbar() {

  
  const [open, setOpen] = useState(false);

  const isAdmin = keycloak.hasRealmRole("admin");
  const isAuthenticated = keycloak.authenticated;


  const handleLogout = () => {
    keycloak.logout({
      redirectUri: window.location.origin
    })
  }

  return (
    <nav className="bg-gray-900 text-white p-4">
      <div className="flex justify-between items-center">

        {/* Logo / Home */}
        <Link to="/" className="font-bold text-lg">
          Printer Manager
        </Link>

        {/* Desktop menu */}
        <div className="hidden md:flex gap-4 items-center">

          <Link to="/">Home</Link>
          <Link to="/reservations">Reservations</Link>

          {isAdmin && (
            <Link to="/admin">Admin</Link>
          )}

          {!isAuthenticated ? (
            <button onClick={() => keycloak.login()}>
              Login
            </button>
          ) : (
            <button onClick={() => keycloak.logout()}>
              Logout
            </button>
          )}
        </div>

        {/* Mobile button */}
        <button
          className="md:hidden"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="flex flex-col gap-2 mt-3 md:hidden">

          <Link to="/" onClick={() => setOpen(false)}>Home</Link>
          <Link to="/reservations" onClick={() => setOpen(false)}>Reservations</Link>

          {isAdmin && (
            <Link to="/admin" onClick={() => setOpen(false)}>
              Admin
            </Link>
          )}

          {!isAuthenticated ? (
            <button onClick={() => keycloak.login()}>
              Login
            </button>
          ) : (
            <button onClick={() => keycloak.logout()}>
              Logout
            </button>
          )}
        </div>
      )}
    </nav>
  );
}

export default Navbar;