import { useState, useEffect } from "react";
import { useAuth } from "../auth/useAuth.jsx";
import Action from "../UI/Actions.jsx";
import AssessmentForm from "../entity/assessment/AssessmentForm.jsx";
import "./Assessment.scss";
import { NavLink, useParams } from "react-router-dom";

function Assessment() {
  //Initalisation
  const { loggedInUser } = useAuth();

  const apiURL = "https://softwarehub.uk/unibase/api";
  const AssessmentEndpoint = `${apiURL}/assessments`;
  const { ModuleID } = useParams();
  //State
  const [assessments, setAssessments] = useState([]);
  const [filteredAssessment, setFilteredAssessment] = useState([]);
  const [showForm, setShowForm] = useState(false);

  const apiGet = async (AssessmentEndpoint) => {
    const response = await fetch(AssessmentEndpoint);
    const result = await response.json();
    setAssessments(result);
  };

  useEffect(() => {
    apiGet(AssessmentEndpoint);
  }, [AssessmentEndpoint]);

  useEffect(() => {
    if (assessments.length > 0) {
      const relevantAssessment = assessments.filter(
        (assessment) => assessment.AssessmentModuleID === parseInt(ModuleID, 10)
      );
      setFilteredAssessment(relevantAssessment);
    }
  }, [assessments, ModuleID]);
  //handlers-----

  const handleAdd = () => setShowForm(true);
  const handleCancel = () => setShowForm(false);
  const handleSuccess = () => {
    handleCancel();
    apiGet(AssessmentEndpoint);
  };
  //view
  return (
    <>
      <h1>Assessments</h1>
      {loggedInUser.UserUserTypeID === 1 && (
        <Action.Tray>
          {!showForm && (
            <Action.Add
              className={"AddAssessment"}
              showText
              buttonText="Add Assessment"
              onClick={handleAdd}
            />
          )}
        </Action.Tray>
      )}
      {showForm && (
        <AssessmentForm onCancel={handleCancel} onSuccess={handleSuccess} />
      )}

      {!assessments ? (
        <p>Loading...</p>
      ) : (
        <>
          {filteredAssessment.length > 0 ? (
            filteredAssessment.map((assessment) => (
              <div className="assessmentCard" key={assessment.AssessmentID}>
                <p className="assessmentName">{assessment.AssessmentName}</p>
                <NavLink to="/student" className="ViewStudentBtn">
                  View Students
                </NavLink>
                <NavLink to="/" button className="Managebtn">
                  Manage
                </NavLink>
              </div>
            ))
          ) : (
            <p>No assessment found for this module</p>
          )}
        </>
      )}
    </>
  );
}
export default Assessment;
