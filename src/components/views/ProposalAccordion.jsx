import AccordionItem from "../UI/AccordionItem";

function ProposalAccordion({
  invitedExpanded,
  setInvitedExpanded,
  yourInvitationsExpanded,
  setYourInvitationsExpanded,
  sentProposals,
  receivedProposals,
  renderProposalCards,
  acceptedInvitedProposals,
  declinedInvitedProposals,
  acceptedReceivedProposals,
  declinedReceivedProposals,
}) {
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
export default ProposalAccordion;
