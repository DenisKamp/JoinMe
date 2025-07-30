import { useState } from "react";
import { useAuth } from "../auth/useAuth.jsx";
import useLoad from "../api/useLoad.js";
import Action from "../UI/Actions.jsx";
import AssessmentForm from "../entity/assessment/AssessmentForm.jsx";
import "./Assessment.scss";
import AssessmentCrudler from "../entity/assessment/AssessmentCrudler.jsx";
import { NavLink, useParams } from "react-router-dom";
import API_URL from "../api/apiURL.js";

function Assessment({ assessment, onModify, onDelete }) {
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
  const [editAssessment, setEditAssessment] = useState(null);
  const [selectedAssessmentID, setSelectedAssessmentID] = useState(null);
  const [readOnly, setReadOnly] = useState(false);
  const rawModule = Array.isArray(moduleData)
    ? moduleData[0]
    : "moduleData not found"; //THIS IS SO CONFUSING

  const handleAdd = () => {
    setEditAssessment(null);
    setReadOnly(false);
    setShowForm(true);
  };
  const handleModify = (assessment) => {
    setEditAssessment(assessment);
    setReadOnly(false);
    setShowForm(true);
  };
  const handleShow = (assessment) => {
    setEditAssessment(assessment);
    setReadOnly(true);
    setShowForm(true);
  };

  const handleDelete = async (assessment) => {
    if (window.confirm("Are you sure you want to delete this assessment?")) {
      await fetch(`${API_URL}/assessments/${assessment.AssessmentID}`, {
        method: "DELETE",
      });
      await loadAssessments(assessmentEndpoint);
    }
  };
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
          initialValues={editAssessment}
          readOnly={readOnly}
        />
      )}

      {!assessments ? (
        <p>{loadingAssessmentsMessage}</p>
      ) : assessments.length > 0 ? (
        assessments.map((assessment) => (
          <div className="assessmentCard" key={assessment.AssessmentID}>
            <p className="assessmentName">{assessment.AssessmentName}
            </p>
            <NavLink to={`/proposal/${assessment.AssessmentID}`} className="defaultBtn" onClick={() => setSelectedAssessmentID(assessment.AssessmentID)}>
              View Students
            </NavLink>

            <Action.Tray>
              {loggedInUser.UserUserTypeID === 1 && (
                <>
                  <Action.Modify
                    showText
                    buttonText="Modify"
                    onClick={() => handleModify(assessment)}
                  />
                  <Action.Delete
                    showText
                    buttonText="Delete"
                    onClick={() => handleDelete(assessment)}
                  />
                </>
              )}
              <Action.DefaultAction
                showText
                buttonText="View Details"
                onClick={() => handleShow(assessment)}
              />
            </Action.Tray>
          </div>
        ))
      ) : (
        <p>No assessment found for this module</p>
      )}
    </>
  );
}

export default Assessment;
