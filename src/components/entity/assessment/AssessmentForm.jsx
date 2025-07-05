import { useState, useEffect } from "react";
import PropTypes from "prop-types";
import Action from "../../UI/Actions.jsx";
import "./AssessmentForm.scss";

const initialAssessment = {
  AssessmentName: null,
  AssessmentModuleID: null,
  //AssessmentModuleName: null,
  AssessmentPercentage: 0,
  AssessmentPublishdate: null,
  AssessmentSubmissiondate: null,
  AssessmentFeedbackdate: null,
  AssessmentBriefURL: "",
  AssessmentAssessmenttypeID: null,
};
function AssessmentForm({ onCancel, onSuccess }) {
  //Initialisation--------------------------
  const conformance = {
    html2js: {
      AssessmentName: (value) => (value === "" ? null : value),
      AssessmentModuleID: (value) => parseInt(value),
      //AssessmentModuleName: (value) => (value === "" ? null : value),
      AssessmentPercentage: (value) => parseInt(value),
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
      //AssessmentModuleName: (value) => (value === null ? "" : value),
      AssessmentPercentage: (value) => value || 0,
      AssessmentPublishdate: (value) => (value ? value.split("T")[0] : ""),
      AssessmentSubmissiondate: (value) => (value ? value.split("T")[0] : ""),
      AssessmentFeedbackdate: (value) => (value ? value.split("T")[0] : ""),
      AssessmentBriefURL: (value) => value || "",
      AssessmentAssessmenttypeID: (value) => (value === null ? 0 : value),
    },
  };
  const apiURL = "https://softwarehub.uk/unibase/api";
  const postAssessmentEndpoint = `${apiURL}/assessments`;
  const modulesEndpoint = `${apiURL}/modules`;
  const assessmentTypeEndpoint = `${apiURL}/assessmenttypes`;

  //State---------------------------------
  const [assessment, setAssessment] = useState(initialAssessment);
  const [moduleNames, setModule] = useState(null);
  const [assesmentTypes, setTypes] = useState(null);

  const apiGet = async (endpoint, setState) => {
    const response = await fetch(endpoint);
    const result = await response.json();
    setState(result);
  };

  useEffect(() => {
    apiGet(modulesEndpoint, setModule);
  }, [modulesEndpoint]);

  useEffect(() => {
    apiGet(assessmentTypeEndpoint, setTypes);
  }, [assessmentTypeEndpoint]);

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
          Module Name
          {!moduleNames ? (
            <p>Loading, please wait...</p>
          ) : (
            <select
              name="AssessmentModuleID"
              value={conformance.js2html["AssessmentModuleID"](
                assessment.AssessmentModuleID
              )}
              onChange={handleChange}
            >
              <option value="0"> None selected</option>
              {moduleNames.map((module) => (
                <option key={module.ModuleID} value={module.ModuleID}>
                  {module.ModuleName}
                </option>
              ))}
            </select>
          )}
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
      </div>

      <Action.Tray>
        <Action.Submit
          className={"addAssessment"}
          showText
          buttonText="Submit"
          onClick={handleSubmit}
        />
        <Action.Cancel
          className={"cancelAssessment"}
          showText
          buttonText="Cancel Form"
          onClick={onCancel}
        />
      </Action.Tray>
    </div>
  );
}

AssessmentForm.propTypes = {
  onCancel: PropTypes.func,
  onSuccess: PropTypes.func,
};
export default AssessmentForm;
