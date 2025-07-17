import { useState } from "react";
import { useAuth } from "../auth/useAuth.jsx";
import useLoad from "../api/useLoad.js";
import Action from "../UI/Actions.jsx";
import AssessmentForm from "../entity/assessment/AssessmentForm.jsx";
import "./Assessment.scss";
import { NavLink, useParams } from "react-router-dom";

function Assessment() {
  const { loggedInUser } = useAuth();
  const { ModuleID } = useParams();
  const moduleEndpoint = `/modules/${ModuleID}`;
  const assessmentEndpoint = `/assessments/module/${ModuleID}`;

  const [
    moduleData,
    setModuleData,
    loadingModuleMessage,
    loadCurrentModuleName,
  ] = useLoad(moduleEndpoint);
  const [
    assessments,
    setAssessments,
    loadingAssessmentsMessage,
    loadAssessments,
  ] = useLoad(assessmentEndpoint);

  const [showForm, setShowForm] = useState(false);
  const rawModule = Array.isArray(moduleData)
    ? moduleData[0]
    : "moduleData not found"; //THIS IS SO CONFUSING

  const handleAdd = () => setShowForm(true);
  const handleCancel = () => setShowForm(false);
  const handleSuccess = async () => {
    handleCancel();
    await loadAssessments(assessmentEndpoint);
  };

  return (
    <>
      <h1>Assessments for {rawModule.ModuleName}</h1>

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
        <AssessmentForm
          onCancel={handleCancel}
          onSuccess={handleSuccess}
          initialModuleID={parseInt(ModuleID, 10)}
          initialModuleName={rawModule.ModuleName}
        />
      )}

      {!assessments ? (
        <p>{loadingAssessmentsMessage}</p>
      ) : assessments.length > 0 ? (
        assessments.map((assessment) => (
          <div className="assessmentCard" key={assessment.AssessmentID}>
            <p className="assessmentName">{assessment.AssessmentName}</p>
            <NavLink to="/student" className="defaultBtn">
              View Students
            </NavLink>
            <NavLink to="/" className="defaultBtn">
              Manage
            </NavLink>
          </div>
        ))
      ) : (
        <p>No assessment found for this module</p>
      )}
    </>
  );
}

export default Assessment;
