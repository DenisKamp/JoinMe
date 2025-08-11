import { useState } from 'react';
import API_URL from "../api/apiURL.js";
import API from "../api/API.js";
import useLoad from "../api/useLoad.js";
import { useAuth } from "../auth/useAuth.jsx";
import { useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import './Notifications.scss';
function Notifications() {

    const [proposals, setProposals] = useState([]);
    const [loadingProposals, setLoadingProposals] = useState("Loading...");
    const { loggedInUser } = useAuth();
    const myProposalEndpoint = "/proposals";

    const userNotifications = proposals.filter((notifications) => 
          (notifications.ProposerID === loggedInUser.UserID ||
          notifications.ProposeeID === loggedInUser.UserID) &&
          notifications.ProposalConfirmationAcknowledgement === 0 );
    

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

    return(
        <div>
            {userNotifications.length === 0 ?<span className="no-notification"></span> : <span className="yes-notification"></span>}
        </div>
    )

}

export default Notifications;