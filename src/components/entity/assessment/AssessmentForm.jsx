import "./AssessmentForm.scss";
import Action from "../../UI/Actions.jsx";
import { useState } from "react";
import PropTypes from "prop-types";

const initialAssessment = {
  AssessmentName: null,
  AssessmentModuleName: null,
  AssessmentModuleID:null,
 // AssessmentPublishdate: null,
  //AssessmentSubmissiondate: 0,
  AssessmentAssessmenttypeDescription: null,
};
function AssessmentForm({ onCancel, onSuccess}) {
  //Initialisation--------------------------
  const conformance = {
    html2js: {
      AssessmentName: (value) => (value === "" ? null : value),
      AssessmentModuleName: (value) => (value === "" ? null : value),
     // AssessmentModuleID: (value) => parseInt(value),
      //need to search what we have to do with dates out of pair programming hours.
     // AssessmentPublishdate: (value) => (value === 0 ? null : parseInt(value)),
    //  AssessmentSubmissiondate: (value) => (value === 0 ? null : parseInt(value)),
      AssessmentAssessmenttypeDescription: (value) => (value === "" ? null : value),
    },
    js2html: {
      AssessmentName: (value) => (value === null ? "" : value),
      AssessmentModuleName: (value) => (value === null ? "" : value),
     // AssessmentModuleID: (value) => value,
    //  AssessmentPublishdate: (value) => (value === null ? 0 : value),
    //  AssessmentSubmissiondate: (value) => (value === null ? 0 : value),
      AssessmentAssessmenttypeDescription: (value) => (value === null ? "" : value),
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
        method:'POST', 
        body:JSON.stringify(record),
        headers:{'Content-type':'application/json'},
    };
    //call the fetch
    const response = await fetch(endpoint,request);
    const result = await response.json();
    return response.status >= 200 && response.status <300
    ? {isSuccess: true}
    :{isSuccess: false, message:result.message}
  };


  //Handlers----------------------
  const handleChange = (event) => {
    const { name, value } = event.target;
    setAssessment({ ...assessment, [name]: conformance.html2js[name](value)});
  };

  const handleSubmit =async () => {
    console.log(`Assessment = [${JSON.stringify(assessment)}]`);
     const result = await apiPost(postAssessmentEndpoint, assessment);

     if(result.isSuccess) onSuccess();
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
           value={conformance.js2html["AssessmentName"](assessment.AssessmentName)}
           onChange={handleChange}
        />
        </label>
        <label>
          Module Name
          <input
            type="text"
            name="AssessmentModuleName"
             value={conformance.js2html["AssessmentModuleName"](assessment.AssessmentModuleName)}
           onChange={handleChange}
          />
        </label>
        <label>
          Assessment Description
          <input
            type="text"
            name="AssessmentAssessmenttypeDescription"
           value={conformance.js2html["AssessmentAssessmenttypeDescription"](assessment.AssessmentAssessmenttypeDescription)}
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
  onSuccess:PropTypes.func,
};
export default AssessmentForm;
