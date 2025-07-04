import { NavLink } from "react-router-dom";
import "./Navbar.scss";
import { useAuth } from "../auth/useAuth.jsx";

function Navbar() {
  const { loggedInUser, logout } = useAuth();
  return (
    <nav>
      <div className="navItem">
        <NavLink to="/">Home</NavLink>
      </div>
      {loggedInUser && (
        <>
          <div className="navItem">
            <NavLink to="/module">Modules</NavLink>
          </div>
         
          
        </>
      )}
      {!loggedInUser ? (
        <div className="navItem">
          <NavLink to="/login">Login</NavLink>
        </div>
      ) : (
        <div className="navItem">
          <NavLink to="/" onClick={logout}>
            Logout
          </NavLink>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
