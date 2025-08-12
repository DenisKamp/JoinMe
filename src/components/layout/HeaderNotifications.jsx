import { useState } from "react";
import API_URL from "../api/apiURL.js";
import API from "../api/API.js";
import useLoad from "../api/useLoad.js";
import { useAuth } from "../auth/useAuth.jsx";
import { useEffect } from "react";
import { NavLink } from "react-router-dom";
import "./HeaderNotifications.scss";

function HeaderNotifications() {
  const myProposalEndpoint = "/proposals";

  /* const [proposals, setProposals, loadingProposals, setLoadingProposals] =
    useLoad(myProposalEndpoint);*/

  const [proposals, setProposals] = useState([]);
  const [loadingProposals, setLoadingProposals] = useState("Loading...");

  const { loggedInUser } = useAuth();

  const notifications = proposals
    ? proposals.filter((notifications) => {
        return (
          notifications.ProposalConfirmationAcknowledgement === 0 &&
          ((notifications.ProposerID === loggedInUser.UserID &&
            (notifications.ProposalConfirmationID === 1 ||
              notifications.ProposalConfirmationID === 2)) ||
            (notifications.ProposeeID === loggedInUser.UserID &&
              notifications.ProposalConfirmationID === null))
        );
      })
    : [];

  const [userNotifications, setUserNotifications] = useState(notifications);
  const fetchProposals = async () => {
    setLoadingProposals("Loading...");
    const res = await API.get(myProposalEndpoint);
    if (res.isSuccess) {
      setProposals(res.result);
      setLoadingProposals(null);
    } else {
      setLoadingProposals("Failed to load proposals.");
    }
  };

  useEffect(() => {
    fetchProposals();
  }, []);

  return (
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
  );
}

export default HeaderNotifications;
