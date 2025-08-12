import { useState } from "react";
import API_URL from "../api/apiURL.js";
import API from "../api/API.js";
import useLoad from "../api/useLoad.js";
import { useAuth } from "../auth/useAuth.jsx";
import { useEffect } from "react";
import { NavLink } from "react-router-dom";
import "./HeaderNotifications.scss";

let updateNotificationsFromOutside;

function HeaderNotifications() {
  const myProposalEndpoint = "/proposals";

  /* const [proposals, setProposals, loadingProposals, setLoadingProposals] =
    useLoad(myProposalEndpoint);*/

  const [userNotifications, setUserNotifications] = useState([]);

  const { loggedInUser } = useAuth();
  
  const fetchProposals = async () => {
    const res = await API.get(myProposalEndpoint);
    if (res.isSuccess && loggedInUser) {
      const filtered = res.result.filter((n) => {
        return (
          n.ProposalConfirmationAcknowledgement === 0 &&
          ((n.ProposerID === loggedInUser.UserID &&
            (n.ProposalConfirmationID === 1 || n.ProposalConfirmationID === 2)) ||
            (n.ProposeeID === loggedInUser.UserID &&
              n.ProposalConfirmationID === null))
        );
      });
      setUserNotifications(filtered);
    }
  };

  useEffect(() => {
    fetchProposals();
    updateNotificationsFromOutside = setUserNotifications;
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
export { updateNotificationsFromOutside };
export default HeaderNotifications;
