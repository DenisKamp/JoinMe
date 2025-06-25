import "./AssessmentForm.scss";
import Action from "../../UI/Actions.jsx";
import { useState } from "react";
import PropTypes from "prop-types";

const initialAssessment = {
  AssessmentName: null,
  AssessmentModuleID: null,
  AssessmentModuleName: null,
  AssessmentPercentage: 0,
  AssessmentPublishdate: null,
  AssessmentSubmissiondate: null,
  AssessmentFeedbackdate: null,
  AssessmentBriefURL: "",
  AssessmentAssessmenttypeDescription: null,
  AssessmentAssessmenttypeID: null,
};
function AssessmentForm({ onCancel, onSuccess }) {
  //Initialisation--------------------------
  const conformance = {
    html2js: {
      AssessmentName: (value) => (value === "" ? null : value),
      AssessmentModuleID: (value) => parseInt(value),
      AssessmentModuleName: (value) => (value === "" ? null : value),
      AssessmentPercentage: (value) => parseInt(value),
      //need to search what we have to do with dates out of pair programming hours.
      AssessmentPublishdate: (value) =>
        value === 0 ? null : new Date(value).toISOString(),
      AssessmentSubmissiondate: (value) =>
        value === 0 ? null : new Date(value).toISOString(),
      AssessmentFeedbackdate: (value) =>
        value === 0 ? null : new Date(value).toISOString(),
      AssessmentBriefURL: (value) => (value === "" ? null : value),
      AssessmentAssessmenttypeDescription: (value) =>
        value === "" ? null : value,
      AssessmentAssessmenttypeID: (value) => parseInt(value),
    },
    js2html: {
      AssessmentName: (value) => (value === null ? "" : value),
      AssessmentModuleID: (value) => value,
      AssessmentModuleName: (value) => (value === null ? "" : value),
      AssessmentPercentage: (value) => value || 0,
      AssessmentPublishdate: (value) => (value ? value.split("T")[0] : ""),
      AssessmentSubmissiondate: (value) => (value ? value.split("T")[0] : ""),
      AssessmentFeedbackdate: (value) => (value ? value.split("T")[0] : ""),
      AssessmentBriefURL: (value) => value || "",
      AssessmentAssessmenttypeDescription: (value) =>
        value === null ? "" : value,
      AssessmentAssessmenttypeID: (value) => value,
    },
  };
  const apiURL = "https://softwarehub.uk/unibase/api";

  const postAssessmentEndpoint = `${apiURL}/assessments`;

  //State---------------------------------
  const [assessment, setAssessment] = useState(initialAssessment);

  /*const apiGet = async (endpoint, setState) => {
    const response = await fetch(endpoint);
    const result = await response.json();
    setState(result);
  };*/

  //Posting to the API
  const apiPost = async (endpoint, record) => {
    //Build request object
    const request = {
      method: "POST",
      body: JSON.stringify(record),
      headers: { "Content-type": "application/json" },
    };
    //call the fetch
    const response = await fetch(endpoint, request);
    const result = await response.json();
    return response.status >= 200 && response.status < 300
      ? { isSuccess: true }
      : { isSuccess: false, message: result.message };
  };

  //Handlers----------------------
  const handleChange = (event) => {
    const { name, value } = event.target;
    setAssessment({ ...assessment, [name]: conformance.html2js[name](value) });
  };

  const handleSubmit = async () => {
    console.log(`Assessment = [${JSON.stringify(assessment)}]`);
    const result = await apiPost(postAssessmentEndpoint, assessment);

    if (result.isSuccess) onSuccess();
    else alert(result.message);
  };

  //View---------------------------------
  return (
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
          />
        </label>
        <label>
          Module ID
          <select
            name="AssessmentModuleID"
            value={conformance.js2html["AssessmentModuleID"](
              assessment.AssessmentModuleID
            )}
            onChange={handleChange}
          >
            <option value="0">None selected</option>

            {[1, 2, 3, 4].map((level) => (
              <option key={level}>{level}</option>
            ))}
          </select>
        </label>
        <label>
          Module Name
          <input
            type="text"
            name="AssessmentModuleName"
            value={conformance.js2html["AssessmentModuleName"](
              assessment.AssessmentModuleName
            )}
            onChange={handleChange}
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
          />
        </label>
        <label>
          Assessment Type ID
          <select
            name="AssessmentAssessmenttypeID"
            value={conformance.js2html["AssessmentAssessmenttypeID"](
              assessment.AssessmentAssessmenttypeID
            )}
            onChange={handleChange}
          >
            <option value="0">None selected</option>

            {[1, 2, 3, 4, 5].map((level) => (
              <option key={level}>{level}</option>
            ))}
          </select>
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
          />
        </label>
        <label>
          Assessment Description
          <input
            type="text"
            name="AssessmentAssessmenttypeDescription"
            value={conformance.js2html["AssessmentAssessmenttypeDescription"](
              assessment.AssessmentAssessmenttypeDescription
            )}
            onChange={handleChange}
          />
        </label>
      </div>

      <Action.Tray>
        <Action.Submit showText buttonText="Submit" onClick={handleSubmit} />
        <Action.Cancel showText buttonText="Cancel Form" onClick={onCancel} />
      </Action.Tray>
    </div>
  );
}

AssessmentForm.protoTypes = {
  onCancel: PropTypes.func,
  onSuccess: PropTypes.func,
};
export default AssessmentForm;
