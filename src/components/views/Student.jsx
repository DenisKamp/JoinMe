import useLoad from "../api/useLoad.js";
import { useState } from "react";
import { Card, CardContainer, ProposalCardContainer } from "../UI/Card.jsx";
import { SearchBar } from "../UI/SearchBar.jsx";
import { SearchResultsList } from "../UI/SearchResultsList.jsx";
import Action from "../UI/Actions.jsx";
import "./Student.scss";
import { useParams } from "react-router-dom";
import { useEffect } from "react";
import API_URL from "../api/apiURL.js";
function Student() {
  const [results, setResults] = useState(null);

  // Initialisation....................
  const myGroupEndpoint = `/Users/Student?orderby=UserLastname`;

  // State.............................
  const [student, loadingMessage] = useLoad(myGroupEndpoint);

  const { selectedAssessmentID } = useParams();
  const [assessment, setAssessment] = useState(null);
  // Handlers..........................

  useEffect(() => {
    async function fetchAssessment() {
      const res = await fetch(`${API_URL}/assessments/${selectedAssessmentID}`);
      const data = await res.json();
      setAssessment(data[0]);
    }

    fetchAssessment();
  }, [selectedAssessmentID]);
  // View..............................

  return (
    <>
      {!student ? (
        <p>{loadingMessage}</p>
      ) : (
        <>
          <div className="App">
            <div className="search-bar-container">
              <SearchBar setResults={setResults} />
              {results && results.length > 0 && (
                <SearchResultsList results={results} />
              )}
            </div>
          </div>
          <h1>Proposals for {assessment ? assessment.AssessmentName : "Loading..."}</h1>
          <div className="proposalCards">
            <div>
              <ProposalCardContainer>
                <h2>Invited</h2>

                {student.slice(0, 5).map((student) => (
                  <div key={student.UserEmail}>
                    <div>
                      <img
                        src={student.UserImageURL}
                        alt={`${student.UserFirstname} ${student.UserLastname}`}
                        className="result-image"
                      />
                      <p>
                        {student.UserFirstname} {student.UserLastname}
                      </p>
                      <p>Email: {student.UserEmail}</p>
                      <Action.Cancel className="invitecancelbtn" showText buttonText="Cancel" />
                    </div>
                  </div>
                ))}
              </ProposalCardContainer>
            </div>
            <div>
              <ProposalCardContainer>
                <h2>Accepted</h2>
                {student.slice(6, 9).map((student) => (
                  <div key={student.UserEmail}>
                    <div>
                      <img
                        src={student.UserImageURL}
                        alt={`${student.UserFirstname} ${student.UserLastname}`}
                        className="result-image"
                      />
                      <p>
                        {student.UserFirstname} {student.UserLastname}
                      </p>
                      <p>Email: {student.UserEmail}</p>
                    </div>
                  </div>
                ))}
              </ProposalCardContainer>
            </div>
            <div>
              <ProposalCardContainer>
                <h2>Your Invitations</h2>
                {student.slice(13, 17).map((student) => (
                  <div key={student.UserEmail}>
                    <div>
                      <img
                        src={student.UserImageURL}
                        alt={`${student.UserFirstname} ${student.UserLastname}`}
                        className="result-image"
                      />
                      <p>
                        {student.UserFirstname} {student.UserLastname}
                      </p>
                      <p>Email: {student.UserEmail}</p>
                      <Action.Submit className="inviteaddbtn" showText buttonText="Accept" />
                      <Action.Cancel className="invitecancelbtn" showText buttonText="Decline" />
                    </div>
                  </div>
                ))}
              </ProposalCardContainer>
            </div>
          </div>
        </>
      )}
    </>
  );
}
export default Student;
