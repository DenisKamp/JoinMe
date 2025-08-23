import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import API from "../api/API";
import ProposalArray from "../entity/groupings/proposalsArray.jsx";
import { Draggable, Droppable } from "../UI/DragAndDrop.jsx";
import Action from "../UI/Actions";
import "./Grouping.scss";

function Grouping() {
  const { AssessmentID } = useParams();

  // Raw data state
  const [allProposals, setAllProposals] = useState([]);
  const [allUsers, setAllUsers] = useState([]);
  const [moduleMembers, setModuleMembers] = useState([]);
  const [workshops, setWorkshops] = useState([]);

  // UI state
  const [selectedWorkshopId, setSelectedWorkshopId] = useState("");
  const [availableStudents, setAvailableStudents] = useState([]);
  const [groups, setGroups] = useState({}); // Right side
  const [isLoading, setIsLoading] = useState(true);
  const [assessmentName, setAssessmentName] = useState("");

  // Effect 1: Fetch all data once
  useEffect(() => {
    const fetchAllData = async () => {
      setIsLoading(true);
      const assessmentRes = await API.get(`/assessments/${AssessmentID}`);
      if (!assessmentRes.isSuccess || !assessmentRes.result.length)
        return setIsLoading(false);
      const currentAssessment = assessmentRes.result[0];
      setAssessmentName(currentAssessment.AssessmentName);
      const moduleID = currentAssessment.AssessmentModuleID;

      const [proposalsRes, usersRes, membersRes] = await Promise.all([
        API.get(`/assessments/${AssessmentID}`),
        API.get(`/users`),
        API.get(`/modulemembers/module/${moduleID}`),
      ]);

      if (proposalsRes.isSuccess) setAllProposals(proposalsRes.result);
      if (usersRes.isSuccess) setAllUsers(usersRes.result);
      if (membersRes.isSuccess) {
        setModuleMembers(membersRes.result);
        const uniqueWorkshops = Array.from(
          new Map(
            membersRes.result
              .filter((m) => m.ModulememberWorkshopID)
              .map((m) => [
                m.ModulememberWorkshopID,
                {
                  id: m.ModulememberWorkshopID,
                  name: m.ModulememberWorkshopName,
                },
              ])
          ).values()
        );
        setWorkshops(uniqueWorkshops);
      }
      setIsLoading(false);
    };
    fetchAllData();
  }, [AssessmentID]);

  // Effect 2: Process data when a workshop is selected
  useEffect(() => {
    if (!selectedWorkshopId || !moduleMembers.length) {
      setAvailableStudents([]);
      setGroups({});
      return;
    }

    const workshopStudentIDs = moduleMembers
      .filter((m) => m.ModulememberWorkshopID.toString() === selectedWorkshopId)
      .map((m) => m.ModulememberUserID);
    const acceptedProposals = allProposals.filter(
      (p) =>
        workshopStudentIDs.includes(p.ProposerID) &&
        workshopStudentIDs.includes(p.ProposeeID) &&
        p.ProposalConfirmationID === 1
    );

    /*
    const acceptedProposals = workshopProposals.filter(
      (p) => p.ProposalConfirmationID === 1
    );*/

    const initialGroups = {};
    let groupCounter = 1;
    acceptedProposals.forEach((proposal) => {
      const proposer = allUsers.find((u) => u.UserID === proposal.ProposerID);
      const proposee = allUsers.find((u) => u.UserID === proposal.ProposeeID);
      if (!proposer || !proposee) return;

      let existingGroupKey = Object.keys(initialGroups).find((key) =>
        initialGroups[key].some(
          (s) => s.UserID === proposer.UserID || s.UserID === proposee.UserID
        )
      );
      if (existingGroupKey) {
        if (
          !initialGroups[existingGroupKey].some(
            (s) => s.UserID === proposer.UserID
          )
        )
          initialGroups[existingGroupKey].push(proposer);
        if (
          !initialGroups[existingGroupKey].some(
            (s) => s.UserID === proposee.UserID
          )
        )
          initialGroups[existingGroupKey].push(proposee);
      } else {
        initialGroups[`group${groupCounter++}`] = [proposer, proposee];
      }
    });
    setGroups(initialGroups);

    const groupedStudentIDs = Object.values(initialGroups)
      .flat()
      .map((s) => s.UserID);
    const unassignedWorkshopStudentIDs = workshopStudentIDs.filter(
      (id) => !groupedStudentIDs.includes(id)
    );
    const unassignedStudents = unassignedWorkshopStudentIDs
      .map((id) => allUsers.find((user) => user.UserID === id))
      .filter(Boolean);
    setAvailableStudents(unassignedStudents);
  }, [selectedWorkshopId, allProposals, allUsers, moduleMembers]);

  // Drag-and-drop state update logic
  const handleDrop = (studentId, sourceContainerId, destinationContainerId) => {
    if (sourceContainerId === destinationContainerId) return;

    const studentToMove = allUsers.find(
      (s) => s.UserID.toString() === studentId
    );
    if (!studentToMove) return;

    if (
      destinationContainerId !== "available" &&
      groups[destinationContainerId] &&
      groups[destinationContainerId].length >= 5
    ) {
      return;
    }

    // Moving from Available Students to a Group
    if (sourceContainerId === "available") {
      setAvailableStudents((prev) =>
        prev.filter((s) => s.UserID.toString() !== studentId)
      );
      setGroups((prev) => ({
        ...prev,
        [destinationContainerId]: [
          ...prev[destinationContainerId],
          studentToMove,
        ],
      }));
    }
    // Moving from a Group to Available Students
    else if (destinationContainerId === "available") {
      setGroups((prev) => ({
        ...prev,
        [sourceContainerId]: prev[sourceContainerId].filter(
          (s) => s.UserID.toString() !== studentId
        ),
      }));
      setAvailableStudents((prev) => [...prev, studentToMove]);
    }
    // Moving between two Groups
    else {
      setGroups((prev) => {
        const newGroups = { ...prev };
        newGroups[sourceContainerId] = newGroups[sourceContainerId].filter(
          (s) => s.UserID.toString() !== studentId
        );
        newGroups[destinationContainerId] = [
          ...newGroups[destinationContainerId],
          studentToMove,
        ];
        return newGroups;
      });
    }
  };

  const handleAddNewGroup = () => {
    const newGroupName = `group${Date.now()}`;
    setGroups((prev) => ({ ...prev, [newGroupName]: [] }));
  };

  if (isLoading) return <h1>Loading Grouping Information...</h1>;

  return (
    <>
      <h1>Grouping for {assessmentName}</h1>
      <div className="grouping-controls">
        <div className="workshop-selector">
          <label htmlFor="workshop-select">Select Workshop:</label>
          <select
            id="workshop-select"
            value={selectedWorkshopId}
            onChange={(e) => setSelectedWorkshopId(e.target.value)}
          >
            <option value="">-- Please select a workshop --</option>
            {workshops.map((ws) => (
              <option key={ws.id} value={ws.id}>
                {ws.name}
              </option>
            ))}
          </select>
        </div>
        {selectedWorkshopId && (
          <Action.Tray>
            <Action.Add
              showText
              buttonText="Add New Group"
              onClick={handleAddNewGroup}
            />
          </Action.Tray>
        )}
      </div>

      {selectedWorkshopId ? (
        <div className="grouping-workspace">
          {/* Left Side: Available Students */}
          <div className="students-pane">
            <Droppable
              id="available"
              onDrop={handleDrop}
              className="group-container full-height"
            >
              <h3>Available Students</h3>
              <div className="group-droppable-area">
                {availableStudents.length > 0 ? (
                  availableStudents.map((student) => (
                    <Draggable
                      key={student.UserID}
                      id={student.UserID.toString()}
                      sourceContainerId="available"
                      className="student-card"
                    >
                      <img
                        src={student.UserImageURL}
                        alt={student.UserFirstname}
                        className="student-avatar"
                      />
                      <p>
                        {student.UserFirstname} {student.UserLastname}
                      </p>
                    </Draggable>
                  ))
                ) : (
                  <div className="empty-group-placeholder">
                    No students available
                  </div>
                )}
              </div>
            </Droppable>
          </div>
          <div className="students-pane">
            <Droppable
              id="available"
              onDrop={handleDrop}
              className="group-container full-height"
            >
              <ProposalArray />
            </Droppable>
          </div>

          {/* Right Side: Groups */}
          <div className="groups-pane">
            {Object.keys(groups).map((key, index) => (
              <Droppable
                key={key}
                id={key}
                onDrop={handleDrop}
                className="group-container"
              >
                <h3>{`Group ${index + 1}`}</h3>
                <div className="group-droppable-area">
                  {groups[key].length > 0 ? (
                    groups[key].map((student) => (
                      <Draggable
                        key={student.UserID}
                        id={student.UserID.toString()}
                        sourceContainerId={key}
                        className="student-card"
                      >
                        <img
                          src={student.UserImageURL}
                          alt={student.UserName}
                          className="student-avatar"
                        />
                        <p>
                          {student.UserFirstname} {student.UserLastname}
                        </p>
                      </Draggable>
                    ))
                  ) : (
                    <div className="empty-group-placeholder">
                      Drop students here
                    </div>
                  )}
                </div>
              </Droppable>
            ))}
          </div>
        </div>
      ) : (
        <p className="selection-prompt">
          Please select a workshop to begin grouping students.
        </p>
      )}
    </>
  );
}

export default Grouping;
