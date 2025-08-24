import { useState } from "react";
import PropTypes from "prop-types";
import useLoad from "../../api/useLoad.js";
import API from "../../api/API.js";
import { useParams } from "react-router-dom";
import Action from "../../UI/Actions.jsx";
import "./AssessmentForm.scss";
import { useModal } from "../../UI/Modal.jsx";
import { Confirm, Error } from "../../UI/ModalNotification.jsx";
const initialAssessment = {
  AssessmentName: null,
  AssessmentModuleID: null,
  AssessmentPercentage: 0,
  AssessmentProposaldeadline: null,
  AssessmentPublishdate: null,
  AssessmentSubmissiondate: null,
  AssessmentFeedbackdate: null,
  AssessmentBriefURL: "",
  AssessmentAssessmenttypeID: null,
};
function AssessmentForm({
  onCancel,
  onSuccess,
  initialModuleName,
  initialValues,
  readOnly,
}) {
  //Initialisation--------------------------
  const conformance = {
    html2js: {
      AssessmentName: (value) => (value === "" ? null : value),
      AssessmentModuleID: (value) => parseInt(value),
      AssessmentPercentage: (value) => parseInt(value),
      AssessmentProposaldeadline: (value) =>
        value === 0 ? null : new Date(value).toISOString(),
      AssessmentPublishdate: (value) =>
        value === 0 ? null : new Date(value).toISOString(),
      AssessmentSubmissiondate: (value) =>
        value === 0 ? null : new Date(value).toISOString(),
      AssessmentFeedbackdate: (value) =>
        value === 0 ? null : new Date(value).toISOString(),
      AssessmentBriefURL: (value) => (value === "" ? null : value),
      AssessmentAssessmenttypeID: (value) => parseInt(value),
    },
    js2html: {
      AssessmentName: (value) => (value === null ? "" : value),
      AssessmentModuleID: (value) => value,
      AssessmentPercentage: (value) => value || 0,
      AssessmentProposaldeadline: (value) => (value ? value.split("T")[0] : ""),
      AssessmentPublishdate: (value) => (value ? value.split("T")[0] : ""),
      AssessmentSubmissiondate: (value) => (value ? value.split("T")[0] : ""),
      AssessmentFeedbackdate: (value) => (value ? value.split("T")[0] : ""),
      AssessmentBriefURL: (value) => value || "",
      AssessmentAssessmenttypeID: (value) => (value === null ? 0 : value),
    },
  };
  const postAssessmentEndpoint = `/assessments`;
  const assessmentTypeEndpoint = `/assessmenttypes`;
  const { ModuleID } = useParams();

  //State---------------------------------

  const [assessment, setAssessment] = useState(
    initialValues
      ? { ...initialAssessment, ...initialValues }
      : { ...initialAssessment, AssessmentModuleID: parseInt(ModuleID) }
  );
  const [assesmentTypes] = useLoad(assessmentTypeEndpoint);

  const [showConfirm, confirmContent, openConfirm, closeConfirm] =
    useModal(false);
  const [showError, errorContent, closeError] = useModal(false);

  //Handlers----------------------
  const handleChange = (event) => {
    const { name, value } = event.target;
    setAssessment({ ...assessment, [name]: conformance.html2js[name](value) });
  };

  const handleConfirm = () => {
    const action = assessment.AssessmentID ? "update" : "create";
    openConfirm(`Are you sure you want to ${action} this assessment?`);
  };

  const handleSubmit = async () => {
    closeConfirm();

    let result;
    if (assessment.AssessmentID) {
      result = await API.put(
        `${postAssessmentEndpoint}/${assessment.AssessmentID}`,
        assessment
      );
    } else {
      // Add mode: POST
      result = await API.post(postAssessmentEndpoint, assessment);
    }
    if (result.isSuccess) {
      onSuccess();
    } else {
      alert(result.message);
    }
  };

  //View---------------------------------
  return (
    <>
      <Confirm
        show={showConfirm}
        message={confirmContent}
        onConfirm={handleSubmit}
        onDismiss={closeConfirm}
      />
      <Error show={showError} message={errorContent} onDismiss={closeError} />
      <div className="assessmentForm">
        <div className="FormTray">
          <label>
            Assessment Name
            <input
              type="text"
              name="AssessmentName"
              value={conformance.js2html["AssessmentName"](
                assessment.AssessmentName
              )}
              onChange={handleChange}
              readOnly={readOnly}
            />
          </label>
          <label>
            Module Name
            <input type="text" value={initialModuleName} readOnly />
            <input
              type="hidden"
              name="AssessmentModuleID"
              value={conformance.js2html["AssessmentModuleID"](ModuleID)}
              readOnly={readOnly}
            />
          </label>

          <label>
            Assessment Percentage
            <input
              type="number"
              name="AssessmentPercentage"
              value={conformance.js2html["AssessmentPercentage"](
                assessment.AssessmentPercentage
              )}
              onChange={handleChange}
              disabled={readOnly}
              readOnly={readOnly}
            />
          </label>
          <label>
            Assessment Type
            {!assesmentTypes ? (
              <p>Loading, please wait...</p>
            ) : (
              <select
                name="AssessmentAssessmenttypeID"
                value={conformance.js2html["AssessmentAssessmenttypeID"](
                  assessment.AssessmentAssessmenttypeID
                )}
                onChange={handleChange}
                disabled={readOnly}
                readOnly={readOnly}
              >
                <option value="0">None selected</option>

                {assesmentTypes.map((types) => (
                  <option
                    key={types.AssessmenttypeID}
                    value={types.AssessmenttypeID}
                  >
                    {types.AssessmenttypeDescription}
                  </option>
                ))}
              </select>
            )}
          </label>
          <label>
            Brief URL
            <input
              type="url"
              name="AssessmentBriefURL"
              value={conformance.js2html["AssessmentBriefURL"](
                assessment.AssessmentBriefURL
              )}
              onChange={handleChange}
              readOnly={readOnly}
            />
          </label>
          <label>
            Proposal Deadline
            <input
              type="date"
              name="AssessmentProposaldeadline"
              value={conformance.js2html["AssessmentProposaldeadline"](
                assessment.AssessmentProposaldeadline
              )}
              onChange={handleChange}
              readOnly={readOnly}
            />
          </label>
          <label>
            Publish Date
            <input
              type="date"
              name="AssessmentPublishdate"
              value={conformance.js2html["AssessmentPublishdate"](
                assessment.AssessmentPublishdate
              )}
              onChange={handleChange}
              readOnly={readOnly}
            />
          </label>
          <label>
            Submission Date
            <input
              type="date"
              name="AssessmentSubmissiondate"
              value={conformance.js2html["AssessmentSubmissiondate"](
                assessment.AssessmentSubmissiondate
              )}
              onChange={handleChange}
              readOnly={readOnly}
            />
          </label>
          <label>
            Feedback Date
            <input
              type="date"
              name="AssessmentFeedbackdate"
              value={conformance.js2html["AssessmentFeedbackdate"](
                assessment.AssessmentFeedbackdate
              )}
              onChange={handleChange}
              readOnly={readOnly}
            />
          </label>
        </div>

        <Action.Tray>
          {!readOnly && (
            <Action.Submit className={"add"} showText onClick={handleConfirm} />
          )}
          <Action.Cancel className={"cancel"} showText onClick={onCancel} />
        </Action.Tray>
      </div>
    </>
  );
}

AssessmentForm.propTypes = {
  onCancel: PropTypes.func,
  onSuccess: PropTypes.func,
  readOnly: PropTypes.bool,
};
AssessmentForm.defaultProps = {
  readOnly: false,
};
export default AssessmentForm;
