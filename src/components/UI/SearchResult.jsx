import "./SearchResult.scss";
import Action from "./Actions.jsx";
import { useState } from "react";
import { useAuth } from "../auth/useAuth.jsx";
import API from "../api/API.js";
import { useParams } from "react-router-dom";
export const SearchResult = ({ result, onSuccess, initialProposal, initialValues }) => {

  const { loggedInUser } = useAuth();
  const initialProposals = {
  ProposerID: loggedInUser.userID,
  ProposeeID: null,
  ProposalAssessmentID: null,
  ProposalConfirmationID: null,
  ProposalProposerName: null,
  ProposalProposeeName: null,
  ProposalAssessmentName: null,
  ProposalConfirmationName: null
};
  const postProposalEndpoint = `/proposals`;
  const { selectedAssessmentID } = useParams();
  //State---------------------------------
  const [proposal, setProposal] = useState(
    initialValues
      ? { ...initialProposals, ...initialValues }
      : initialProposals
  );

  //Handlers----------------------
  const handleSubmit = async () => {
  const payload = {
    ...proposal,
    ProposerID: loggedInUser.UserID,
    ProposeeID: result.UserID,
    ProposalAssessmentID : selectedAssessmentID,
  };

    const result2 = await API.post(postProposalEndpoint, payload);

  if (result2.isSuccess) onSuccess();
  else alert(result2.message);
  };
  return (
    <div className="search-result">
      <img
        src={result.UserImageURL}
        alt={`${result.UserFirstname} ${result.UserLastname}`}
        className="result-image"
      />
      <p>
        {result.UserFirstname} {result.UserLastname}
      </p>
      <p>Email: {result.UserEmail}</p>
      
      <Action.Tray>
        {/*Have to work on this button for the next sprint*/}
        <Action.DefaultAction showText buttonText="Invite" onClick={handleSubmit} />
      </Action.Tray>
    </div>
  );
};
