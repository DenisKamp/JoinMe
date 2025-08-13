import { useState } from "react";
import useLoad from "../../api/useLoad.js";
import { useModal, Modal } from "../../UI/Modal.jsx";
import API from "../../api/API.js";
import Action from "../../UI/Actions.jsx";
import AssessmentForm from "./AssessmentForm.jsx";
import { Alert, Confirm, Error } from "../../UI/ModalNotification.jsx";
import "./AssessmentCrudler.scss";

function AssessmentCrudler({ getAssessmentEndpoint }) {
  // Initialisation ------------------------------
  const assessmentsEndpoint = `/assessments`;

  // State ---------------------------------------
  const [assessments, , loadingMessage, loadAssessments] = useLoad(
    getAssessmentEndpoint
  );
  const [showForm, formTitle, openForm, closeForm] = useModal(false);
  const [showAlert, alertContent, openAlert, closeAlert] = useModal(false);
  const [showConfirm, confirmContent, openConfirm, closeConfirm] =
    useModal(false);
  const [showError, errorContent, openError, closeError] = useModal(false);
  const [selectedAssessment, setSelectedAssessment] = useState(null);
  const [isReadOnly, setIsReadOnly] = useState(false);

  const openModifyForm = (assessment) => {
    setSelectedAssessment(assessment);
    setIsReadOnly(false);
    openForm("Edit Assessment");
  };

  const openViewForm = (assessment) => {
    setSelectedAssessment(assessment);
    setIsReadOnly(true);
    openForm("View Assessment Details");
  };

  const openDeleteConfirmation = (assessment) => {
    setSelectedAssessment(assessment);
    openConfirm(
      `Are you sure you want to delete assessment ${assessment.AssessmentName}?`
    );
  };

  const handleModify = async (assessment) => {
    const putEndpoint = `${assessmentsEndpoint}/${assessment.AssessmentID}`;
    const result = await API.put(putEndpoint, assessment);
    checkSuccess(result, "Assessment successfully updated");
  };

  const handleDelete = async () => {
    const result = await API.delete(
      `${assessmentsEndpoint}/${selectedAssessment.AssessmentID}`
    );
    closeConfirm();
    if (result.isSuccess) {
      openAlert("Assessment successfully deleted");
      await loadAssessments(getAssessmentEndpoint);
    } else {
      openError(result.message);
    }
  };

  const handleSuccess = async () => {
    closeForm();
    openAlert("Assessment successfully added");
    await loadAssessments(getAssessmentEndpoint);
  };

  const checkSuccess = async (result, successMessage) => {
    if (result.isSuccess) {
      closeForm();
      openAlert(successMessage);
      await loadAssessments(getAssessmentEndpoint);
    } else openError(result.message);
  };

  return (
    <div className="assessmentCrudler">
      <Modal show={showForm} title={formTitle}>
        <AssessmentForm
          initialValues={selectedAssessment}
          onCancel={closeForm}
          onSuccess={handleSuccess}
          readOnly={isReadOnly}
        />
      </Modal>

      <Alert show={showAlert} message={alertContent} onDismiss={closeAlert} />
      <Confirm
        show={showConfirm}
        message={confirmContent}
        onConfirm={handleDelete}
        onDismiss={closeConfirm}
      />
      <Error show={showError} message={errorContent} onDismiss={closeError} />

      <main>
        {!assessments ? (
          <p>{loadingMessage}</p>
        ) : assessments.length > 0 ? (
          assessments.map((assessment) => (
            <div className="assessmentCard" key={assessment.AssessmentID}>
              <p className="assessmentName">{assessment.AssessmentName}</p>
              <Action.View
                showText
                buttonText="View"
                onClick={() => openViewForm(assessment)}
              />
              <Action.Modify
                showText
                buttonText="Edit"
                onClick={() => openModifyForm(assessment)}
              />
              <Action.Delete
                showText
                buttonText="Delete"
                onClick={() => openDeleteConfirmation(assessment)}
              />
            </div>
          ))
        ) : (
          <p>No assessment found.</p>
        )}
      </main>
    </div>
  );
}

export default AssessmentCrudler;
