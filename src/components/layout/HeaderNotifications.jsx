import { useState } from "react";
import API_URL from "../api/apiURL.js";
import API from "../api/API.js";
import { useAuth } from "../auth/useAuth.jsx";
import { useEffect } from "react";
import { NavLink } from "react-router-dom";
import "./HeaderNotifications.scss";

let updateNotifications;

function HeaderNotifications() {
  const myProposalEndpoint = "/proposals";

  /* const [proposals, setProposals, loadingProposals, setLoadingProposals] =
    useLoad(myProposalEndpoint);*/

  const [userNotifications, setUserNotifications] = useState([]);

  const { loggedInUser } = useAuth();
  
  const fetchProposals = async () => {
    const res = await API.get(myProposalEndpoint);
    if (res.isSuccess && loggedInUser) {
      const filtered = res.result.filter((notification) => {
        return (
          notification.ProposalConfirmationAcknowledgement === 0 &&
          ((notification.ProposerID === loggedInUser.UserID &&
            (notification.ProposalConfirmationID === 1 || notification.ProposalConfirmationID === 2)) ||
            (notification.ProposeeID === loggedInUser.UserID &&
              notification.ProposalConfirmationID === null))
        );
      });
      setUserNotifications(filtered);
    }
  };

  useEffect(() => {
    fetchProposals();
    updateNotifications = setUserNotifications;
  }, []);


  return (
    loggedInUser.UserUserTypeID === 2 && (
    <div>
      {userNotifications.length === 0 ? (
        <span className="no-notification"></span>
      ) : (
        <span className="yes-notification">
          <NavLink
            to={`/proposal/${userNotifications[0].ProposalAssessmentID}`}
            className="yes-notification"
          ></NavLink>
        </span>
      )}
    </div>
  )
);
}
export { updateNotifications };
export default HeaderNotifications;
