import { useState, useEffect } from "react";
import Action from "../UI/Actions.jsx";
import AssessmentForm from "../entity/assessment/AssessmentForm.jsx";
import "./Assessment.scss";
import { NavLink } from "react-router-dom";

function Assessment() {
  //Initalisation

  const apiURL = "https://softwarehub.uk/unibase/api";
  const AssessmentEndpoint = `${apiURL}/assessments`;
  
  //State
  const [assessments, setAssessments] = useState(null);
    const [showForm, setShowForm] = useState(false);

  const apiGet = async (AssessmentEndpoint) => {
    const response = await fetch(AssessmentEndpoint);
    const result = await response.json();
    setAssessments(result);
  };

  useEffect(() => {
    apiGet(AssessmentEndpoint);
  }, [AssessmentEndpoint]);

  //handlers-----

   const handleAdd = () =>setShowForm(true);
  const handleCancel = () =>setShowForm(false);
  const handleSuccess = () =>{
    handleCancel();
    apiGet(AssessmentEndpoint);
  }
  //view
  return (
    <>
      <h1>Assessments</h1>
       <Action.Tray>
      {!showForm && <Action.Add showText buttonText = "Add Assessment" onClick={handleAdd}/>}
     </Action.Tray>
     {showForm && <AssessmentForm onCancel = {handleCancel} onSuccess={handleSuccess}/>}
    

      
      {!assessments ? (
        <p>Loading...</p>
      ) : (
        <>
          {assessments.map((assessment) => {
            return (
              <div className="assessmentCard" key={assessment.AssessmentID}>
                <p className="assessmentName">{assessment.AssessmentName}</p>
                <NavLink to="/student" className="ViewStudentBtn">
                  View Students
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
