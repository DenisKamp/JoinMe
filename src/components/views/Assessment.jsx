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
  const [currentModuleName, setCurrentModuleName] = useState("Loading....");
  const [assessments, setAssessments] = useState([]);
  const [filteredAssessment, setFilteredAssessment] = useState([]);
  const [showForm, setShowForm] = useState(false);

  const apiGet = async (AssessmentEndpoint) => {
    const response = await fetch(AssessmentEndpoint);
    const result = await response.json();
    setAssessments(result);
  };

  const apiGetModuleDetails = async (moduleId)=>
  {
    const response = await fetch(`${apiURL}/modules/${moduleId}`);
     const result = await response.json();
     const moduleData = Array.isArray(result) && result.length >0 ? result[0] :result;
    if (moduleData && moduleData.ModuleName) {
        setCurrentModuleName(moduleData.ModuleName);
      } else {
        setCurrentModuleName("Unknown Module");
      }
  }

  useEffect(() => {
    apiGet(AssessmentEndpoint);
  }, [AssessmentEndpoint]);

  useEffect(() => {
    if(ModuleID){
      apiGetModuleDetails(ModuleID);

    if (assessments.length > 0) {
      const relevantAssessment = assessments.filter(
        (assessment) => assessment.AssessmentModuleID === parseInt(ModuleID, 10)
      );
      setFilteredAssessment(relevantAssessment);
    } else{
      setFilteredAssessment([]);
    }
  }
}, [assessments, ModuleID]);

  //handlers-----

  const handleAdd = () => setShowForm(true);
  const handleCancel = () => setShowForm(false);
  const handleSuccess = () => {
    handleCancel();
    apiGet(AssessmentEndpoint);
  };
  const handleDelete = async (assessmentId) => {
    if (window.confirm("Are you sure you want to delete this assessment?")) {
      await fetch(`${apiURL}/assessments/${assessmentId}`, { method: "DELETE" });
      apiGet(AssessmentEndpoint);
    }
  };
  
  //view
  return (
    <>
      <h1>Assessments for {currentModuleName}</h1>
      {loggedInUser.UserUserTypeID === 1 && (
        <Action.Tray>
          {!showForm && (
            <Action.Add
              className={"add"}
              showText
              buttonText="Add Assessment"
              onClick={handleAdd}
            />
          )}
        </Action.Tray>
      )}
      {showForm && (
        <AssessmentForm onCancel={handleCancel} onSuccess={handleSuccess} initialModuleID={parseInt(ModuleID, 10)} initialModuleName={currentModuleName} />
      )}

      {!assessments ? (
        <p>Loading...</p>
      ) : (
        <>
          {filteredAssessment.length > 0 ? (
            filteredAssessment.map((assessment) => (
              <div className="assessmentCard" key={assessment.AssessmentID}>
                <p className="assessmentName">{assessment.AssessmentName}</p>
                <NavLink to="/student" className="defaultBtn">
                  View Students
                </NavLink>
                <Action.Modify showText  buttonText="Edit">
                 Edit
                </Action.Modify>
                <Action.Delete showText  buttonText="Delete" onClick={() => handleDelete(assessment.AssessmentID)}/>
         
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
