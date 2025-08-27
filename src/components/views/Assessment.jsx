import { useState, useEffect } from "react";
import { useAuth } from "../auth/useAuth.jsx";
import useLoad from "../api/useLoad.js";
import Action from "../UI/Actions.jsx";
import AssessmentForm from "../entity/assessment/AssessmentForm.jsx";
import API from "../api/API.js";
import "./Assessment.scss";
import { Modal, useModal } from "../UI/Modal.jsx";
import { NavLink, useParams } from "react-router-dom";

function Assessment() {
  const { loggedInUser } = useAuth();
  const { ModuleID } = useParams();
  const moduleEndpoint = `/modules/${ModuleID}`;
  const assessmentEndpoint = `/assessments/module/${ModuleID}`;

  const [moduleData] = useLoad(moduleEndpoint);
  const [assessments, , loadingAssessmentsMessage, loadAssessments] =
    useLoad(assessmentEndpoint);  const [allUsers] = useLoad(`/users`);
  const [showForm, formTitle, openForm, closeForm] = useModal(false);
  const [initialValues, setInitialValues] = useState(null);
  const [isReadOnly, setIsReadOnly] = useState(false);
  const [studentGroups, setStudentGroups] = useState({});
  const [showGroupModal, setShowGroupModal] = useState(false);
  const [selectedGroup, setSelectedGroup] = useState(null);

  const rawModule = Array.isArray(moduleData)
    ? moduleData[0]
    : "moduleData not found";

  const mapMemberToUser = (m) => {
    const u = Array.isArray(allUsers)
      ? allUsers.find((uu) => uu.UserID === m.GroupmemberUserID)
      : null;

    if (u) return u;

    const parts = (m.GroupmemberUserName || "").trim().split(" ");
    const first = parts[0] || m.GroupmemberUserName || "";
    const last = parts.slice(1).join(" ");
    return {
      UserID: m.GroupmemberUserID,
      UserFirstname: first,
      UserLastname: last,
      UserImageURL: "",
    };
  };

  const fetchMyGroupForAssessment = async (assessmentId) => {
    const [groupsRes, membersRes] = await Promise.all([
      API.get("/groups"),
      API.get("/groupmembers"),
    ]);

    if (!groupsRes.isSuccess || !membersRes.isSuccess) {
      return null;
    }

    const groups = (groupsRes.result || []).filter(
      (g) => g.GroupAssessmentID === assessmentId
    );
    const members = (membersRes.result || []).filter(
      (m) =>
        m.GroupmemberGroupName &&
        groups.some((g) => g.GroupID === m.GroupmemberGroupID)
    );

    const myMembership = members.find(
      (m) => m.GroupmemberUserID === loggedInUser.UserID
    );
    if (!myMembership) return null;

    const myGroup = groups.find(
      (g) => g.GroupID === myMembership.GroupmemberGroupID
    );
    if (!myGroup) return null;

    const memberRecords = members.filter(
  (m) => m.GroupmemberGroupID === myGroup.GroupID
);

return {
  groupName: myGroup.GroupName,
  members: memberRecords.map((m) => {
    const u = Array.isArray(allUsers)
      ? allUsers.find((uu) => uu.UserID === m.GroupmemberUserID)
      : null;

    if (u) {
      return {
        UserID: u.UserID,
        UserFirstname: u.UserFirstname,
        UserLastname: u.UserLastname,
        UserImageURL: u.UserImageURL || "",
      };
    }

    const [first, ...rest] = (m.GroupmemberUserName || "").split(" ");
    return {
      UserID: m.GroupmemberUserID,
      UserFirstname: first || m.GroupmemberUserName,
      UserLastname: rest.join(" "),
      UserImageURL: "",
    };
  }),
};}

  useEffect(() => {
    if (!assessments || loggedInUser.UserUserTypeID !== 2) return;

    let isCancelled = false;

    (async () => {
      const entries = await Promise.all(
        assessments.map(async (a) => {
          try {
            const data = await fetchMyGroupForAssessment(a.AssessmentID);
            return [a.AssessmentID, data || null];
          } catch {
            return [a.AssessmentID, null];
          }
        })
      );

      if (!isCancelled) {
        const map = {};
        entries.forEach(([aid, data]) => {
          map[aid] = data;
        });
        setStudentGroups(map);
      }
    })();

    return () => {
      isCancelled = true;
    };
  }, [assessments, loggedInUser.UserID, loggedInUser.UserUserTypeID]);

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
      const result = await API.delete(
        `/assessments/${assessment.AssessmentID}`
      );
      if (result.isSuccess) {
        await loadAssessments(assessmentEndpoint);
      } else {
        alert(result.message);
      }
    }
  };

  const handleSuccess = async () => {
    closeForm();
    await loadAssessments(assessmentEndpoint);
  };

  const openGroupForAssessment = (assessmentId) => {
    const g = studentGroups[assessmentId];
    if (g) {
      setSelectedGroup(g);
    } else {
      setSelectedGroup(null);
    }
    setShowGroupModal(true);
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
        assessments.map((assessment) => {
          return (
            <div className="assessmentCard" key={assessment.AssessmentID}>
              <p className="assessmentName">{assessment.AssessmentName}</p>

              {loggedInUser.UserUserTypeID === 2 && (
                <>
                  <NavLink
                    to={`/proposal/${assessment.AssessmentID}`}
                    className="defaultBtn"
                  >
                    My Proposals
                  </NavLink>

                  <Action.DefaultAction
                    showText
                    buttonText="View Group"
                    onClick={() =>
                      openGroupForAssessment(assessment.AssessmentID)
                    }
                  />
                </>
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
          );
        })
      ) : (
        <p>No assessment found for this module</p>
      )}

      {/* Student Group Modal */}
      <Modal
        show={showGroupModal}
        title={selectedGroup?.groupName || "My Group"}
      >
        {selectedGroup ? (
          <div className="group-container published">
            <div className="group-header">
              <h3>{selectedGroup.groupName}</h3>
            </div>
            <div className="group-droppable-area">
              {selectedGroup.members.map((student) => (
                <div key={student.UserID} className="student-card">
                  {student.UserImageURL ? (
                    <img
                      src={student.UserImageURL}
                      alt={`${student.UserFirstname} ${student.UserLastname}`}
                      className="student-avatar"
                    />
                  ) : null}
                  <p>
                    {student.UserFirstname} {student.UserLastname}
                  </p>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <p>No group assigned yet.</p>
        )}
        <Action.DefaultAction
          showText
          buttonText="Close"
          onClick={() => setShowGroupModal(false)}
        />
      </Modal>
    </>
  );
}

export default Assessment;
