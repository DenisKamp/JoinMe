import { useState } from "react";
import Action from "../UI/Actions.jsx";
import { updateNotifications } from "../layout/HeaderNotifications.jsx";
import AccordionItem from "../UI/AccordionItem.jsx";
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
  const [invitedExpanded, setInvitedExpanded] = useState(true);
  const [yourInvitationsExpanded, setYourInvitationsExpanded] = useState(true);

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
    <div className="proposal-accordion">
      {/* Main Accordion: Invited */}
      <div className="accordion-section">
        <div
          className={`accordion-main-header ${
            invitedExpanded ? "expanded" : ""
          }`}
          onClick={() => setInvitedExpanded(!invitedExpanded)}
        >
          <h2>Invited</h2>
          <span className="accordion-icon">{invitedExpanded ? "−" : "+"}</span>
        </div>

        {invitedExpanded && (
          <div className="accordion-main-content">
            <AccordionItem title="Sent" isOpen={true}>
              {sentProposals.length > 0 ? (
                renderProposalCards(sentProposals)
              ) : (
                <p className="empty-message">No sent invitations</p>
              )}
            </AccordionItem>

            <AccordionItem title="Accepted">
              {acceptedInvitedProposals.length > 0 ? (
                renderProposalCards(acceptedInvitedProposals)
              ) : (
                <p className="empty-message">No accepted invitations</p>
              )}
            </AccordionItem>

            <AccordionItem title="Declined">
              {declinedInvitedProposals.length > 0 ? (
                renderProposalCards(declinedInvitedProposals)
              ) : (
                <p className="empty-message">No declined invitations</p>
              )}
            </AccordionItem>
          </div>
        )}
      </div>

      {/* Main Accordion: Your Invitations */}
      <div className="accordion-section">
        <div
          className={`accordion-main-header ${
            yourInvitationsExpanded ? "expanded" : ""
          }`}
          onClick={() => setYourInvitationsExpanded(!yourInvitationsExpanded)}
        >
          <h2>Your Invitations</h2>
          <span className="accordion-icon">
            {yourInvitationsExpanded ? "−" : "+"}
          </span>
        </div>

        {yourInvitationsExpanded && (
          <div className="accordion-main-content">
            <AccordionItem title="Received" isOpen={true}>
              {receivedProposals.length > 0 ? (
                renderProposalCards(receivedProposals)
              ) : (
                <p className="empty-message">No received invitations</p>
              )}
            </AccordionItem>

            <AccordionItem title="Accepted">
              {acceptedReceivedProposals.length > 0 ? (
                renderProposalCards(acceptedReceivedProposals)
              ) : (
                <p className="empty-message">No accepted invitations</p>
              )}
            </AccordionItem>

            <AccordionItem title="Declined">
              {declinedReceivedProposals.length > 0 ? (
                renderProposalCards(declinedReceivedProposals)
              ) : (
                <p className="empty-message">No declined invitations</p>
              )}
            </AccordionItem>
          </div>
        )}
      </div>
    </div>
  );
}

export default ProposalList;
