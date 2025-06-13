import { NavLink } from "react-router-dom";
import "./Navbar.scss";

function Navbar() {
  return (
    <nav>
      <div className="navItem">
        <NavLink to="/">Home</NavLink>
      </div>
      <div className="navItem">
        <NavLink to="/module">Modules</NavLink>
      </div>
      <div className="navItem">
        <NavLink to="/student">Students</NavLink>
      </div>
      <div className="navItem">
        <NavLink to="/assessment">Assessment</NavLink>
      </div>
      <div className="navItem">
        <NavLink to="/TestPage">TestPage</NavLink>
      </div>
    </nav>
  );
}

export default Navbar;
