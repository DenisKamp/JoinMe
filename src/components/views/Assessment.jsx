import { useState, useEffect } from "react";
import { Card, CardContainer } from "../UI/Card.jsx";
import "./Assessment.scss";
import { NavLink } from "react-router-dom";

function Assessment() {
  //Initalisation
  const apiURL = "https://softwarehub.uk/unibase/api";
  const AssessmentEndpoint = `${apiURL}/assessments`;

  const assessment1 = {
    AssessmentName: "Topic 1 Numbr Systems and Binary Logic",
    AssessmentPercentage: 8,
    AssessmentPublishdate: "2022-10-01T10:00:00.000Z",
    AssessmentSubmissiondate: "2022-10-02T19:00:00.000Z",
    AssessmentFeedbackdate: null,
    AssessmentBriefURL:
      "https://canvas.kingston.ac.uk/courses/23318/quizzes/39047",
  };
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

  const handleAdd = (Assessment) => {
    Assessment.ID = Math.floor(10000 * Math.random());

    setAssessments([...assessments, assessment1]);
    console.log(`Length of assessments : ${assessments.length}`);
  };
  //view
  return (
    <>
      <h1>Assessments</h1>
      <NavLink
        to="/"
        className="Addassessmentbtn"
        onClick={() => handleAdd(assessment1)}
      >
        Add Assessment
      </NavLink>
      {!assessments ? (
        <p>Loading...</p>
      ) : (
        <>
          {assessments.map((assessment) => {
            return (
              <div className="assessmentCard" key={assessment.AssessmentID}>
                <p className="assessmentName">{assessment.AssessmentName}</p>
                <NavLink to="/student" className="Groupbtn">
                  View Assesment
                </NavLink>
                <NavLink to="/" button className="Managebtn">
                  Manage
                </NavLink>
              </div>
            );
          })}
        </>
      )}
    </>
  );
}
export default Assessment;
