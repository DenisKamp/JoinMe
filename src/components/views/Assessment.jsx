import { useState } from "react";
import { useAuth } from "../auth/useAuth.jsx";
import useLoad from "../api/useLoad.js";
import Action from "../UI/Actions.jsx";
import AssessmentForm from "../entity/assessment/AssessmentForm.jsx";
import API from "../api/API.js";
import "./Assessment.scss";
import { Modal, useModal } from "../UI/Modal.jsx";
import { NavLink, useParams } from "react-router-dom";
import API_URL from "../api/apiURL.js";
import Grouping from "./Grouping.jsx";

function Assessment() {
  const { loggedInUser } = useAuth();
  const { ModuleID } = useParams();
  const moduleEndpoint = `/modules/${ModuleID}`;
  const assessmentEndpoint = `/assessments/module/${ModuleID}`;

  const [moduleData] = useLoad(moduleEndpoint);
  const [assessments, , loadingAssessmentsMessage, loadAssessments] =
    useLoad(assessmentEndpoint);

  const [showForm, formTitle, openForm, closeForm] = useModal(false);
  const [initialValues, setInitialValues] = useState(null);
  const [isReadOnly, setIsReadOnly] = useState(false);

  const rawModule = Array.isArray(moduleData)
    ? moduleData[0]
    : "moduleData not found";

  const handleAdd = () => {
    setInitialValues(null);
    setIsReadOnly(false);
    openForm("Add New Assessment");
  };
  const handleModify = (assessment) => {
    setInitialValues(assessment);
    setIsReadOnly(false);
    openForm("Edit Assessment");
  };
  const handleShow = (assessment) => {
    setInitialValues(assessment);
    setIsReadOnly(true);
    openForm("View Assessment Details");
  };

  const handleDelete = async (assessment) => {
    if (window.confirm("Are you sure you want to delete this assessment?")) {
      // Using your API service is cleaner than raw fetch
      const result = await API.delete(
        `/assessments/${assessment.AssessmentID}`
      );
      if (result.isSuccess) {
        await loadAssessments(assessmentEndpoint);
      } else {
        alert(result.message); // Or use your Error modal
      }
    }
  };

  const handleSuccess = async () => {
    closeForm();
    await loadAssessments(assessmentEndpoint);
  };

  return (
    <>
      <h1>Assessments for {rawModule.ModuleName}</h1>

      {loggedInUser.UserUserTypeID === 1 && (
        <Action.Tray>
          <Action.Add
            showText
            buttonText="Add Assessment"
            onClick={handleAdd}
          />
        </Action.Tray>
      )}

      <Modal show={showForm} title={formTitle}>
        <AssessmentForm
          onCancel={closeForm}
          onSuccess={handleSuccess}
          initialValues={initialValues}
          readOnly={isReadOnly}
          initialModuleID={parseInt(ModuleID, 10)}
          initialModuleName={rawModule.ModuleName}
        />
      </Modal>

      {!assessments ? (
        <p>{loadingAssessmentsMessage}</p>
      ) : assessments.length > 0 ? (
        assessments.map((assessment) => (
          <div className="assessmentCard" key={assessment.AssessmentID}>
            <p className="assessmentName">{assessment.AssessmentName}</p>
            {loggedInUser.UserUserTypeID === 2 && (
              <NavLink
                to={`/proposal/${assessment.AssessmentID}`}
                className="defaultBtn"
              >
                My Proposals
              </NavLink>
            )}
            <Action.Tray>
              {loggedInUser.UserUserTypeID === 1 && (
                <>
                  <NavLink
                    to={`/assessment/${assessment.AssessmentID}/grouping`}
                    className="NavButton"
                  >
                    Form Groups
                  </NavLink>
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
