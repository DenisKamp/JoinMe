import "./Header.scss";
import { useAuth } from "../auth/useAuth.jsx";
import "../Views/Proposal.scss";
import HeaderNotifications from "./HeaderNotifications.jsx";

function Header() {
  const { loggedInUser } = useAuth();
  return (
    <header>
      <h1>JoinMe</h1>
      <div className="loginHeader">
        {loggedInUser ? (
          <div className="notification-profileimage">
            <HeaderNotifications />

            <img
              src={loggedInUser.UserImageURL}
              alt={loggedInUser.UserFirstName}
              className="result-image"
            />
          </div>
        ) : (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="ProfileLogo"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M17.982 18.725A7.488 7.488 0 0 0 12 15.75a7.488 7.488 0 0 0-5.982 2.975m11.963 0a9 9 0 1 0-11.963 0m11.963 0A8.966 8.966 0 0 1 12 21a8.966 8.966 0 0 1-5.982-2.275M15 9.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
            />
          </svg>
        )}
        {loggedInUser && (
          <p className="welcome">Welcome {loggedInUser.UserFirstName}</p>
        )}
      </div>
    </header>
  );
}

export default Header;
