import { useState, useEffect } from "react";
import { SearchBar } from "../UI/SearchBar.jsx";
import { SearchResultsList } from "../UI/SearchResultsList.jsx";
import "../UI/SearchResult.scss";
import "./Proposal.scss";
import { useParams } from "react-router-dom";
import API_URL from "../api/apiURL.js";
import API from "../api/API.js";
import { useAuth } from "../auth/useAuth.jsx";
import useLoad from "../api/useLoad.js";
import Action from "../UI/Actions.jsx";
import { WorkshopDetails } from "../entity/workshop/Workshop.jsx";
import ProposalList from "./ProposalList.jsx";

function Proposal() {
  const [results, setResults] = useState(null);
  const [proposals, setProposals] = useState(null);
  const [loadingProposals, setLoadingProposals] = useState("Loading...");
  const [images, setImages] = useState([]);
  const { selectedAssessmentID } = useParams();
  const { loggedInUser } = useAuth();
  const {
    workshopStudents,
    loadingWorkshopStudents,
    workshopName,
    assessment,
  } = WorkshopDetails(loggedInUser, selectedAssessmentID);
  const initialProposals = {
    ProposerID: loggedInUser.userID,
    ProposeeID: null,
    ProposalAssessmentID: null,
    ProposalConfirmationID: null,
    ProposalProposerName: null,
    ProposalProposeeName: null,
    ProposalAssessmentName: null,
    ProposalConfirmationName: null,
  };
  const [hasSubmittedSelfProposal, setHasSubmittedSelfProposal] =
    useState(false);

  const today = new Date();
  const submissionDate = assessment?.AssessmentSubmissiondate
    ? new Date(assessment.AssessmentSubmissiondate)
    : null;

  const [selfProposal, setSelfProposal] = useState(initialProposals);

  // Initialisation....................

  const myProposalEndpoint = "/proposals";
  const studentsEndpoint = "/users";
  // State.............................
  const [myProposals, loadProposals] = useLoad(myProposalEndpoint);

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
    fetchStudentImages();
  }, []);
  useEffect(() => {
    if (proposals && proposals.length > 0 && loggedInUser) {
      // Look for existing self-proposal
      const existingSelfProposal = proposals.find(
        (p) =>
          p.ProposerID === loggedInUser.UserID &&
          p.ProposeeID === loggedInUser.UserID &&
          p.ProposalAssessmentID === Number(selectedAssessmentID)
      );

      if (existingSelfProposal) {
        setHasSubmittedSelfProposal(true);
      }
    }
  }, [proposals, loggedInUser, selectedAssessmentID]);

  // Handlers..........................
  const handleDelete = async (proposal, onSuccess) => {
    const response = await fetch(
      `${API_URL}/proposals/${proposal.ProposalID}`,
      {
        method: "DELETE",
      }
    );

    if (response.ok) {
      onSuccess();
    }
  };
  const handleModifyAccept = async (proposal, onSuccess) => {
    const response = await fetch(
      `${API_URL}/proposals/${proposal.ProposalID}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ProposalConfirmationID: 1,
        }),
      }
    );

    if (response.ok) {
      onSuccess();
    }
  };

  const handleModifyAcknowledgement = async (proposal, onSuccess) => {
    const response = await fetch(
      `${API_URL}/proposals/${proposal.ProposalID}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ProposalConfirmationAcknowledgement: 1,
        }),
      }
    );

    if (response.ok) {
      onSuccess();
    }
  };

  const handleSelfProposal = async () => {
    const payload = {
      ...selfProposal,
      ProposerID: loggedInUser.UserID,
      ProposeeID: loggedInUser.UserID,
      ProposalAssessmentID: selectedAssessmentID,
      ProposalConfirmationID: 1,
      ProposalConfirmationAcknowledgement: 1,
    };

    const result = await API.post(myProposalEndpoint, payload);

    if (result.isSuccess) {
      setHasSubmittedSelfProposal(true); // Update state on success
      fetchProposals(); // Refresh the proposals list
    } else {
      alert(result.message);
    }
  };

  const handleModifyDecline = async (proposal, onSuccess) => {
    const response = await fetch(
      `${API_URL}/proposals/${proposal.ProposalID}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ProposalConfirmationID: 2,
        }),
      }
    );

    if (response.ok) {
      onSuccess();
    }
  };

  // View..............................
  if (submissionDate && today > submissionDate) {
    return (
      <h1>Submission date has passed. You can no longer submit proposals.</h1>
    );
  }
  return (
    <>
      {!proposals ? (
        <p>{loadingProposals}</p>
      ) : (
        <>
          <div className="App">
            <div className="search-bar-container">
              <SearchBar
                setResults={setResults}
                studentList={workshopStudents}
                isLoading={loadingWorkshopStudents}
                proposals={proposals}
                currentUserID={loggedInUser.UserID}
              />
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
            {console.log(submissionDate)}
          </h1>
          <h2 className="workshop-title">Your Workshop: {workshopName}</h2>
          <Action.DefaultAction
            className={`selfProposalButton ${
              hasSubmittedSelfProposal ? "disabled-button" : ""
            }`}
            showText
            buttonText={
              hasSubmittedSelfProposal
                ? "✓ Added to Random Group"
                : "Put me in a random group"
            }
            onClick={() => {
              if (hasSubmittedSelfProposal) {
                alert("You've already been added to a random group.");
              } else {
                handleSelfProposal();
              }
            }}
            style={
              hasSubmittedSelfProposal
                ? {
                    opacity: 0.5,
                    cursor: "not-allowed",
                    backgroundColor: "#e0e0e0",
                    color: "#707070",
                    border: "1px dashed #aaa",
                    boxShadow: "none",
                    position: "relative",
                  }
                : {}
            }
          />
          <ProposalList
            proposals={proposals}
            images={images}
            selectedAssessmentID={selectedAssessmentID}
            loggedInUser={loggedInUser}
            fetchProposals={fetchProposals}
            handleDelete={handleDelete}
            handleModifyAccept={handleModifyAccept}
            handleModifyDecline={handleModifyDecline}
            handleModifyAcknowledgement={handleModifyAcknowledgement}
          />
        </>
      )}
    </>
  );
}
export default Proposal;
