import {
  ProposalCardContainer,
  ProposalInnerCardContainer,
} from "../UI/Card.jsx";
import { useState } from "react";
import Action from "../UI/Actions.jsx";
import { updateNotificationsFromOutside } from "../layout/HeaderNotifications.jsx";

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
  return (
    <div className="proposalCards">
      <div>
        <ProposalCardContainer>
          <h2>Invited</h2>
          <ProposalInnerCardContainer>
            <h3>Sent</h3>
            {/* Invited Sent Container */}
            {proposals.map(
              (invites) =>
                invites.ProposerID === loggedInUser.UserID &&
                invites.ProposalConfirmationID !== 1 &&
                invites.ProposalAssessmentID === Number(selectedAssessmentID) &&
                images.map(
                  (images) =>
                    invites.ProposeeID === images.UserID && (
                      <div key={invites.ProposalID}>
                        <div className="proposalStudentCard">
                          <img
                            src={images.UserImageURL}
                            className="result-image"
                          />
                          <p>{invites.ProposalProposeeName}</p>
                          <Action.Cancel
                            className="invitecancelbtn"
                            showText
                            buttonText="Cancel"
                            onClick={() =>
                              handleDelete(invites, fetchProposals)
                            }
                          />
                        </div>
                      </div>
                    )
                )
            )}
          </ProposalInnerCardContainer>
          <ProposalInnerCardContainer>
            <h3>Accepted</h3>
            {/* Invited Accepted Container */}
            {proposals.map(
              (invites) =>
                invites.ProposerID === loggedInUser.UserID &&
                invites.ProposalConfirmationID === 1 &&
                invites.ProposalAssessmentID === Number(selectedAssessmentID) &&
                images.map(
                  (images) =>
                    invites.ProposeeID === images.UserID && (
                      <div key={invites.ProposalID}>
                        <div className="proposalStudentCard">
                          <img
                            src={images.UserImageURL}
                            className="result-image"
                          />
                          <p>{invites.ProposalProposeeName}</p>
                          {invites.ProposalConfirmationAcknowledgement ===
                            0 && (
                            <Action.DefaultAction
                              showText
                              buttonText="Mark as Read"
                              onClick={() => {
                                handleModifyAcknowledgement(
                                  invites,
                                  fetchProposals
                                );
                                if (updateNotificationsFromOutside) { updateNotificationsFromOutside((prev) => prev.slice(1)); }
                              }}
                            />
                          )}
                        </div>
                      </div>
                    )
                )
            )}
          </ProposalInnerCardContainer>
          <ProposalInnerCardContainer>
            {/* Invited Declined Container */}
            <h3>Declined</h3>
            {proposals.map(
              (invites) =>
                invites.ProposerID === loggedInUser.UserID &&
                invites.ProposalConfirmationID === 2 &&
                invites.ProposalAssessmentID === Number(selectedAssessmentID) &&
                images.map(
                  (images) =>
                    invites.ProposeeID === images.UserID && (
                      <div key={invites.ProposalID}>
                        <div className="proposalStudentCard">
                          <img
                            src={images.UserImageURL}
                            className="result-image"
                          />
                          <p>{invites.ProposalProposeeName}</p>
                          {invites.ProposalConfirmationAcknowledgement ===
                            0 && (
                            <Action.DefaultAction
                              showText
                              buttonText="Mark as Read"
                              onClick={() => {
                                handleModifyAcknowledgement(
                                  invites,
                                  fetchProposals
                                );
                                if (updateNotificationsFromOutside) { updateNotificationsFromOutside((prev) => prev.slice(1)); }
                              }}
                            />
                          )}
                        </div>
                      </div>
                    )
                )
            )}
          </ProposalInnerCardContainer>
        </ProposalCardContainer>
      </div>
      <div>
        <ProposalCardContainer>
          <h2>Your Invitations</h2>
          <ProposalInnerCardContainer>
            <h3>Received</h3>
            {/* Received Container */}
            {proposals.map(
              (invites) =>
                invites.ProposeeID === loggedInUser.UserID &&
                invites.ProposalConfirmationID === null &&
                invites.ProposalAssessmentID === Number(selectedAssessmentID) &&
                images.map(
                  (images) =>
                    invites.ProposerID === images.UserID && (
                      <div key={invites.ProposalID}>
                        <div className="proposalStudentCard">
                          <img
                            src={images.UserImageURL}
                            className="result-image"
                          />
                          <p>{invites.ProposalProposerName}</p>
                          <Action.Submit
                            className="inviteaddbtn"
                            showText
                            buttonText="Accept"
                            onClick={() => {
                              handleModifyAccept(invites, fetchProposals);
                              if (updateNotificationsFromOutside) { updateNotificationsFromOutside((prev) => prev.slice(1)); }
                            }}
                          />
                          <Action.Cancel
                            className="invitecancelbtn"
                            showText
                            buttonText="Decline"
                            onClick={() => {
                              handleModifyDecline(invites, fetchProposals);
                              if (updateNotificationsFromOutside) { updateNotificationsFromOutside((prev) => prev.slice(1)); }
                            }}
                          />
                        </div>
                      </div>
                    )
                )
            )}
          </ProposalInnerCardContainer>

          <ProposalInnerCardContainer>
            <h3>Accepted</h3>
            {/* Received Accepted Container */}
            {proposals.map(
              (invites) =>
                invites.ProposeeID === loggedInUser.UserID &&
                invites.ProposalConfirmationID === 1 &&
                invites.ProposalAssessmentID === Number(selectedAssessmentID) &&
                images.map(
                  (images) =>
                    invites.ProposerID === images.UserID && (
                      <div key={invites.ProposalID}>
                        <div className="proposalStudentCard">
                          <img
                            src={images.UserImageURL}
                            className="result-image"
                          />
                          <p>{invites.ProposalProposerName}</p>
                        </div>
                      </div>
                    )
                )
            )}
          </ProposalInnerCardContainer>

          <ProposalInnerCardContainer>
            {/* Received Declined Container */}

            <h3>Declined</h3>

            {proposals.map(
              (invites) =>
                invites.ProposeeID === loggedInUser.UserID &&
                invites.ProposalConfirmationID === 2 &&
                invites.ProposalAssessmentID === Number(selectedAssessmentID) &&
                images.map(
                  (images) =>
                    invites.ProposerID === images.UserID && (
                      <div key={invites.ProposalID}>
                        <div className="proposalStudentCard">
                          <img
                            src={images.UserImageURL}
                            className="result-image"
                          />
                          <p>{invites.ProposalProposerName}</p>
                        </div>
                      </div>
                    )
                )
            )}
          </ProposalInnerCardContainer>
        </ProposalCardContainer>
      </div>
    </div>
  );
}

export default ProposalList;
