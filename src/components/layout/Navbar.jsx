import { NavLink } from "react-router-dom";
import "./Navbar.scss";

function Navbar() {
  return (
    <nav>
      <div className="navItem">
        <NavLink to="/module">Staff View</NavLink>
      </div>
      <div className="navItem">
        <NavLink to="/assessment">Student View</NavLink>
      </div>
    </nav>
  );
}

export default Navbar;
