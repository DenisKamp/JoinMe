import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import API from "../api/API";
import ProposalArray from "../entity/groupings/proposalsArray.jsx";
import { Draggable, Droppable } from "../UI/DragAndDrop.jsx";
import Action from "../UI/Actions";
import "./Grouping.scss";

function Grouping() {
  const { AssessmentID } = useParams();

  const [allProposals, setAllProposals] = useState([]);
  const [allUsers, setAllUsers] = useState([]);
  const [moduleMembers, setModuleMembers] = useState([]);
  const [workshops, setWorkshops] = useState([]);

  const [selectedWorkshopId, setSelectedWorkshopId] = useState("");
  const [availableStudents, setAvailableStudents] = useState([]);
  const [groups, setGroups] = useState({});
  const [proposalGroups, setProposalGroups] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [assessmentName, setAssessmentName] = useState("");

  useEffect(() => {
    const fetchAllData = async () => {
      setIsLoading(true);
      const assessmentRes = await API.get(`/assessments/${AssessmentID}`);
      if (!assessmentRes.isSuccess || !assessmentRes.result.length) {
        setIsLoading(false);
        return;
      }

      const currentAssessment = assessmentRes.result[0];
      setAssessmentName(currentAssessment.AssessmentName);
      const moduleID = currentAssessment.AssessmentModuleID;

      const [proposalsRes, usersRes, membersRes] = await Promise.all([
        API.get(`/proposals`),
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

  useEffect(() => {
    if (!selectedWorkshopId || !moduleMembers.length) {
      setAvailableStudents([]);
      setGroups({});
      setProposalGroups([]);
      return;
    }

    const workshopStudentIDs = moduleMembers
      .filter((m) => m.ModulememberWorkshopID.toString() === selectedWorkshopId)
      .map((m) => m.ModulememberUserID);

    const acceptedProposals = allProposals.filter(
      (p) =>
        p.ProposalAssessmentID.toString() === AssessmentID &&
        workshopStudentIDs.includes(p.ProposerID) &&
        workshopStudentIDs.includes(p.ProposeeID) &&
        p.ProposalConfirmationID === 1
    );

    const acceptedStudentIDs = new Set(
      acceptedProposals.flatMap((p) => [p.ProposerID, p.ProposeeID])
    );

    const groupedProposals = {};
    acceptedProposals.forEach((p) => {
      if (!groupedProposals[p.ProposerID]) {
        groupedProposals[p.ProposerID] = [p.ProposerID];
      }
      groupedProposals[p.ProposerID].push(p.ProposeeID);
    });
    setProposalGroups(Object.values(groupedProposals));

    setGroups({});
    const unassignedStudents = workshopStudentIDs
      .filter((id) => !acceptedStudentIDs.has(id))
      .map((id) => allUsers.find((user) => user.UserID === id))
      .filter(Boolean);

    setAvailableStudents(unassignedStudents);
  }, [selectedWorkshopId, allProposals, allUsers, moduleMembers]);

  const handleDrop = (
    id,
    sourceContainerId,
    destinationContainerId,
    dataStudents = []
  ) => {
    if (sourceContainerId === destinationContainerId) return;

    let studentsToMove = [];

    if (sourceContainerId === "available") {
      const student = allUsers.find((s) => s.UserID.toString() === id);
      if (!student) return;
      studentsToMove = [student];
      setAvailableStudents((prev) =>
        prev.filter((s) => s.UserID !== student.UserID)
      );
    } else if (sourceContainerId === "proposalGroups") {
      if (!dataStudents.length) return;

      studentsToMove = dataStudents
        .map((sId) => allUsers.find((s) => s.UserID.toString() === sId))
        .filter(Boolean);

      setProposalGroups(
        (prev) =>
          prev
            .filter((group) => {
              // remove the dragged group
              const groupIds = group.map((s) => s.toString());
              return JSON.stringify(groupIds) !== JSON.stringify(dataStudents);
            })
            .map((group) =>
              // strip out any students that were just moved
              group.filter((sId) => !dataStudents.includes(sId.toString()))
            )
            .filter((group) => group.length > 0) // drop empty groups
      );
    } else if (groups[sourceContainerId]) {
      if (dataStudents.length) {
        studentsToMove = groups[sourceContainerId].filter((s) =>
          dataStudents.includes(s.UserID.toString())
        );
      } else {
        const student = groups[sourceContainerId].find(
          (s) => s.UserID.toString() === id
        );
        if (!student) return;
        studentsToMove = [student];
      }

      setGroups((prev) => ({
        ...prev,
        [sourceContainerId]: prev[sourceContainerId].filter(
          (s) => !studentsToMove.includes(s)
        ),
      }));
    }

    if (destinationContainerId === "available") {
      setAvailableStudents((prev) => [...prev, ...studentsToMove]);
    } else {
      setGroups((prev) => ({
        ...prev,
        [destinationContainerId]: [
          ...(prev[destinationContainerId] || []),
          ...studentsToMove,
        ],
      }));
    }
  };

  const handleAddNewGroup = () => {
    const newGroupName = `group${Date.now()}`;
    setGroups((prev) => ({ ...prev, [newGroupName]: [] }));
  };

  const handlePublishGroups = async () => {};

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
            <Action.Submit
              showText
              className="add"
              buttonText="Publish Groups"
              onClick={handlePublishGroups}
            />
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
          {/* Available Students */}
          <div className="students-pane">
            <Droppable
              id="available"
              onDrop={handleDrop}
              className="group-container full-height"
            >
              <h3>Available Students</h3>
              <div className="group-droppable-area">
                {availableStudents.length ? (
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

          {/* Proposal Groups */}
          <div className="students-pane">
            <ProposalArray
              selectedWorkshopId={selectedWorkshopId}
              allUsers={allUsers}
              proposalGroups={proposalGroups}
              setProposalGroups={setProposalGroups}
              handleDrop={handleDrop}
            />
          </div>

          {/* Groups */}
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
                  {groups[key].length ? (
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
