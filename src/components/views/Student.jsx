import { useState } from "react";
import { SearchBar } from "../UI/SearchBar.jsx";
import { SearchResultsList } from "../UI/SearchResultsList.jsx";
import "../UI/SearchResult.scss";
import "./Student.scss";
import { useParams } from "react-router-dom";
import { useEffect } from "react";
import API_URL from "../api/apiURL.js";
import API from "../api/API.js";
import { useAuth } from "../auth/useAuth.jsx";
import useLoad from "../api/useLoad.js";
import ProposalList from "./ProposalList.jsx";

function Student() {
  const [results, setResults] = useState(null);
  const [proposals, setProposals] = useState([]);
  const [loadingProposals, setLoadingProposals] = useState("Loading...");
  const [images, setImages] = useState([]);
  const [assessment, setAssessment] = useState(null);

  const [workshopStudents, setWorkshopStudents] = useState([]);
  const [loadingWorkshopStudents, setLoadingWorkshopStudents] = useState(true);
  const [workshopName, setWorkshopName] = useState("");

  const { selectedAssessmentID } = useParams();
  const { loggedInUser } = useAuth();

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
    const fetchWorkshopAndAssessmentData = async () => {
      setLoadingWorkshopStudents(true);

      const assessmentRes = await API.get(
        `/assessments/${selectedAssessmentID}`
      );

      const currentAssessment = assessmentRes.result[0];
      setAssessment(currentAssessment);
      const moduleID = currentAssessment.AssessmentModuleID;

      const userModulesRes = await API.get(
        `/modulemembers/User/${loggedInUser.UserID}`
      );
      if (!userModulesRes.isSuccess) {
        setWorkshopStudents([]);
        setLoadingWorkshopStudents(false);
        return;
      }

      const currentUserMembership = userModulesRes.result.find(
        (m) => m.ModulememberModuleID === moduleID
      );

      const workshopID = currentUserMembership?.ModulememberWorkshopID;
      setWorkshopName(
        currentUserMembership?.ModulememberWorkshopName ||
          "No workshop assigned"
      );

      if (!workshopID) {
        setWorkshopStudents([]);
        setLoadingWorkshopStudents(false);
        return;
      }

      const allMembersRes = await API.get("/modulemembers");
      if (!allMembersRes.isSuccess) {
        setLoadingWorkshopStudents(false);
        return;
      }

      const allStudentsRes = await API.get("/Users/Student");
      if (!allStudentsRes.isSuccess) {
        setLoadingWorkshopStudents(false);
        return;
      }

      const workshopMemberIDs = allMembersRes.result
        .filter(
          (m) =>
            m.ModulememberModuleID === moduleID &&
            m.ModulememberWorkshopID === workshopID &&
            m.ModulememberUserID !== loggedInUser.UserID
        )
        .map((m) => m.ModulememberUserID);

      const filteredStudents = allStudentsRes.result.filter((student) =>
        workshopMemberIDs.includes(student.UserID)
      );

      setWorkshopStudents(filteredStudents);
      setLoadingWorkshopStudents(false);
    };

    if (loggedInUser && selectedAssessmentID) {
      fetchWorkshopAndAssessmentData();
    }
  }, [loggedInUser, selectedAssessmentID]);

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
            ProposalConfirmationID: 1,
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
            ProposalConfirmationID: 2,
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
          </h1>

          <h2 className="workshop-title">Your Workshop: {workshopName}</h2>

          <ProposalList
            proposals={proposals}
            images={images}
            selectedAssessmentID={selectedAssessmentID}
            loggedInUser={loggedInUser}
            fetchProposals={fetchProposals}
            handleDelete={handleDelete}
            handleModifyAccept={handleModifyAccept}
            handleModifyDecline={handleModifyDecline}
          />
        </>
      )}
    </>
  );
}
export default Student;
