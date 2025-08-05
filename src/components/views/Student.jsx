import { useState } from "react";
import {
  Card,
  CardContainer,
  ProposalCardContainer,
  ProposalInnerCardContainer,
} from "../UI/Card.jsx";
import { SearchBar } from "../UI/SearchBar.jsx";
import { SearchResultsList } from "../UI/SearchResultsList.jsx";
import "../UI/SearchResult.scss";
import Action from "../UI/Actions.jsx";
import "./Student.scss";
import { useParams } from "react-router-dom";
import { useEffect } from "react";
import API_URL from "../api/apiURL.js";
import API from "../api/API.js";
import { useAuth } from "../auth/useAuth.jsx";
import useLoad from "../api/useLoad.js";
function Student() {
  const [results, setResults] = useState(null);

  // Initialisation....................

  const myProposalEndpoint = "/proposals";
  const studentsEndpoint = "/users";
  // State.............................
  const [myProposals, loadProposals] = useLoad(myProposalEndpoint);

  const [proposals, setProposals] = useState([]);
  const [loadingProposals, setLoadingProposals] = useState("Loading...");
  const [images, setImages] = useState([]);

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

  const fetchStudentImages = async () => {
    const res = await API.get(studentsEndpoint);
    if (res.isSuccess) {
      setImages(res.result);
    }
  };

  useEffect(() => {
    fetchProposals();
  }, []);

  useEffect(() => {
    fetchStudentImages();
  }, []);

  const { selectedAssessmentID } = useParams();

  const { loggedInUser } = useAuth();
  const [assessment, setAssessment] = useState(null);

  useEffect(() => {
    async function fetchAssessment() {
      const res = await fetch(`${API_URL}/assessments/${selectedAssessmentID}`);

      const data = await res.json();
      setAssessment(data[0]);
    }

    fetchAssessment();
  }, [selectedAssessmentID]);

  // Handlers..........................
  const handleDelete = async (proposal, onSuccess) => {
    if (window.confirm("Are you sure you want to delete this proposal?")) {
      const response = await fetch(
        `${API_URL}/proposals/${proposal.ProposalID}`,
        {
          method: "DELETE",
        }
      );

      if (response.ok) {
        onSuccess();
      }
    }
  };
  const handleModifyAccept = async (proposal, onSuccess) => {
    if (window.confirm("Are you sure you want to accept this proposal?")) {
      const response = await fetch(
        `${API_URL}/proposals/${proposal.ProposalID}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            ProposalConfirmationID: 1, // Set ProposalConfirmationID to 1
          }),
        }
      );

      if (response.ok) {
        onSuccess();
      }
    }
  };

  const handleModifyDecline = async (proposal, onSuccess) => {
    if (window.confirm("Are you sure you want to decline this proposal?")) {
      const response = await fetch(
        `${API_URL}/proposals/${proposal.ProposalID}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            ProposalConfirmationID: 2, // Set ProposalConfirmationID to 2
          }),
        }
      );

      if (response.ok) {
        onSuccess();
      }
    }
  };
  // View..............................

  return (
    <>
      {!proposals ? (
        <p>{loadingProposals}</p>
      ) : (
        <>
          <div className="App">
            <div className="search-bar-container">
              <SearchBar setResults={setResults} />
              {results && results.length > 0 && (
                <SearchResultsList
                  results={results}
                  fetchProposals={fetchProposals}
                />
              )}
            </div>
          </div>
          <h1>
            Proposals for{" "}
            {assessment ? assessment.AssessmentName : "Loading..."}
          </h1>
          <div className="proposalCards">
            <div>
              <ProposalCardContainer>
                <h2>Invited</h2>
                <ProposalInnerCardContainer>
                  {/* Sent Container */}
                  <h3>Sent</h3>

                  {proposals.map(
                    (invites) =>
                      invites.ProposerID === loggedInUser.UserID &&
                      invites.ProposalConfirmationID !== 1 &&
                      invites.ProposalAssessmentID ===
                        Number(selectedAssessmentID) &&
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
                  {/* Invited Accepted Container */}
                  <h3>Accepted</h3>

                  {proposals.map(
                    (invites) =>
                      invites.ProposerID === loggedInUser.UserID &&
                      invites.ProposalConfirmationID === 1 &&
                      invites.ProposalAssessmentID ===
                        Number(selectedAssessmentID) &&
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
                      invites.ProposalAssessmentID ===
                        Number(selectedAssessmentID) &&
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
                  {/* Received invites Container */}
                  <h3>Received</h3>

                  {proposals.map(
                    (invites) =>
                      invites.ProposeeID === loggedInUser.UserID &&
                      invites.ProposalConfirmationID === null &&
                      invites.ProposalAssessmentID ===
                        Number(selectedAssessmentID) &&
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
                                  onClick={() =>
                                    handleModifyAccept(invites, fetchProposals)
                                  }
                                />
                                <Action.Cancel
                                  className="invitecancelbtn"
                                  showText
                                  buttonText="Decline"
                                  onClick={() =>
                                    handleModifyDecline(invites, fetchProposals)
                                  }
                                />
                              </div>
                            </div>
                          )
                      )
                  )}
                </ProposalInnerCardContainer>

                <ProposalInnerCardContainer>
                  {/* Received Accepted Container */}

                  <h3>Accepted</h3>

                  {proposals.map(
                    (invites) =>
                      invites.ProposeeID === loggedInUser.UserID &&
                      invites.ProposalConfirmationID === 1 &&
                      invites.ProposalAssessmentID ===
                        Number(selectedAssessmentID) &&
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
                      invites.ProposalAssessmentID ===
                        Number(selectedAssessmentID) &&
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
        </>
      )}
    </>
  );
}
export default Student;
