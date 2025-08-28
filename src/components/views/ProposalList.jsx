import { useState } from "react";
import Action from "../UI/Actions.jsx";
import { updateNotifications } from "../layout/HeaderNotifications.jsx";
import ProposalAccordion from "./ProposalAccordion.jsx";
import "./ProposalList.scss";

function ProposalList({
  proposals,
  images,
  handleDelete,
  handleModifyAccept,
  handleModifyDecline,
  selectedAssessmentID,
  loggedInUser,
  fetchProposals,
  handleModifyAcknowledgement,
}) {
  const [invitedExpanded, setInvitedExpanded] = useState(false);
  const [yourInvitationsExpanded, setYourInvitationsExpanded] = useState(false);

  const renderProposalCards = (items) => {
    return items.map((item) => (
      <div key={item.proposalId} className="proposalStudentCard">
        <img src={item.imageUrl} className="result-image" />
        <p>{item.name}</p>
        {item.action}
      </div>
    ));
  };

  const sentProposals = proposals
    .filter(
      (invite) =>
        invite.ProposerID === loggedInUser.UserID &&
        invite.ProposalConfirmationID !== 1 &&
        invite.ProposalConfirmationID !== 2 &&
        invite.ProposalAssessmentID === Number(selectedAssessmentID)
    )
    .map((invite) => {
      const image = images.find((img) => img.UserID === invite.ProposeeID);
      return {
        proposalId: invite.ProposalID,
        imageUrl: image?.UserImageURL,
        name: invite.ProposalProposeeName,
        action: (
          <Action.Cancel
            className="invitecancelbtn"
            showText
            buttonText="Cancel"
            onClick={() => handleDelete(invite, fetchProposals)}
          />
        ),
      };
    });

  const acceptedInvitedProposals = proposals
    .filter(
      (invite) =>
        invite.ProposerID === loggedInUser.UserID &&
        invite.ProposalConfirmationID === 1 &&
        invite.ProposalAssessmentID === Number(selectedAssessmentID) &&
        invite.ProposeeID !== loggedInUser.UserID
    )
    .map((invite) => {
      const image = images.find((img) => img.UserID === invite.ProposeeID);
      return {
        proposalId: invite.ProposalID,
        imageUrl: image?.UserImageURL,
        name: invite.ProposalProposeeName,
        action: invite.ProposalConfirmationAcknowledgement === 0 && (
          <Action.DefaultAction
            showText
            buttonText="Mark as Read"
            onClick={() => {
              handleModifyAcknowledgement(invite, fetchProposals);
              if (updateNotifications) {
                updateNotifications((prev) => prev.slice(1));
              }
            }}
          />
        ),
      };
    });

  const declinedInvitedProposals = proposals
    .filter(
      (invite) =>
        invite.ProposerID === loggedInUser.UserID &&
        invite.ProposalConfirmationID === 2 &&
        invite.ProposalAssessmentID === Number(selectedAssessmentID)
    )
    .map((invite) => {
      const image = images.find((img) => img.UserID === invite.ProposeeID);
      return {
        proposalId: invite.ProposalID,
        imageUrl: image?.UserImageURL,
        name: invite.ProposalProposeeName,
        action: invite.ProposalConfirmationAcknowledgement === 0 && (
          <Action.DefaultAction
            showText
            buttonText="Mark as Read"
            onClick={() => {
              handleModifyAcknowledgement(invite, fetchProposals);
              if (updateNotifications) {
                updateNotifications((prev) => prev.slice(1));
              }
            }}
          />
        ),
      };
    });

  const receivedProposals = proposals
    .filter(
      (invite) =>
        invite.ProposeeID === loggedInUser.UserID &&
        invite.ProposalConfirmationID === null &&
        invite.ProposalAssessmentID === Number(selectedAssessmentID)
    )
    .map((invite) => {
      const image = images.find((img) => img.UserID === invite.ProposerID);
      return {
        proposalId: invite.ProposalID,
        imageUrl: image?.UserImageURL,
        name: invite.ProposalProposerName,
        action: (
          <>
            <Action.Submit
              className="inviteaddbtn"
              showText
              buttonText="Accept"
              onClick={() => {
                handleModifyAccept(invite, fetchProposals);
                if (updateNotifications) {
                  updateNotifications((prev) => prev.slice(1));
                }
              }}
            />
            <Action.Cancel
              className="invitecancelbtn"
              showText
              buttonText="Decline"
              onClick={() => {
                handleModifyDecline(invite, fetchProposals);
                if (updateNotifications) {
                  updateNotifications((prev) => prev.slice(1));
                }
              }}
            />
          </>
        ),
      };
    });

  const acceptedReceivedProposals = proposals
    .filter(
      (invite) =>
        invite.ProposeeID === loggedInUser.UserID &&
        invite.ProposalConfirmationID === 1 &&
        invite.ProposalAssessmentID === Number(selectedAssessmentID) &&
        invite.ProposerID !== loggedInUser.UserID
    )
    .map((invite) => {
      const image = images.find((img) => img.UserID === invite.ProposerID);
      return {
        proposalId: invite.ProposalID,
        imageUrl: image?.UserImageURL,
        name: invite.ProposalProposerName,
        action: null,
      };
    });

  const declinedReceivedProposals = proposals
    .filter(
      (invite) =>
        invite.ProposeeID === loggedInUser.UserID &&
        invite.ProposalConfirmationID === 2 &&
        invite.ProposalAssessmentID === Number(selectedAssessmentID)
    )
    .map((invite) => {
      const image = images.find((img) => img.UserID === invite.ProposerID);
      return {
        proposalId: invite.ProposalID,
        imageUrl: image?.UserImageURL,
        name: invite.ProposalProposerName,
        action: null,
      };
    });

  return (
    <ProposalAccordion
      invitedExpanded={invitedExpanded}
      setInvitedExpanded={setInvitedExpanded}
      yourInvitationsExpanded={yourInvitationsExpanded}
      sentProposals={sentProposals}
      receivedProposals={receivedProposals}
      renderProposalCards={renderProposalCards}
      acceptedInvitedProposals={acceptedInvitedProposals}
      declinedInvitedProposals={declinedInvitedProposals}
      acceptedReceivedProposals={acceptedReceivedProposals}
      declinedReceivedProposals={declinedReceivedProposals}
      setYourInvitationsExpanded={setYourInvitationsExpanded}
    />
  );
}

export default ProposalList;
