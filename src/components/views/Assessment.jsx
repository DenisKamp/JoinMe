import { useState, useEffect } from "react";
import { Card, CardContainer } from "../UI/Card.jsx";
import "./Assessment.scss";

function Assessment() {
  //Initalisation
  const apiURL = "https://softwarehub.uk/unibase/api";
  const AssessmentEndpoint = `${apiURL}/assessments`;

  //State
  const [assessments, setAssessments] = useState(null);
  const apiGet = async (AssessmentEndpoint) => {
    const response = await fetch(AssessmentEndpoint);
    const result = await response.json();
    setAssessments(result);
  };

  useEffect(() => {
    apiGet(AssessmentEndpoint);
  }, [AssessmentEndpoint]);

  //handlers-----
  /*
  const handleAdd = (Assessment) => {
    Assessment.UserID = Math.floor(10000 * Math.random());

    setAssessments([...assessments, newAssessment]);
    console.log(`Length of assessments : ${assessments.length}`);
  };*/
  //view
  return (
    <>
      <h1>Assessments</h1>
      {!assessments ? (
        <p>Loading...</p>
      ) : (
        <>
          <CardContainer>
            {assessments.map((assessment) => {
              return (
                <div className="moduleCard" key={assessment.AssessmentID}>
                  <p className="assessmentName">{assessment.AssessmentName}</p>
                  <div>
        
                  </div>
                </div>
              );
            })}
          </CardContainer>       
        </>
      )}
    </>
  );
}
export default Assessment;
