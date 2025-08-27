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

  const [groups, setGroups] = useState({}); // Draft groups
  const [proposalGroups, setProposalGroups] = useState([]);
  const [publishedGroups, setPublishedGroups] = useState([]); // Persisted groups
  const [selectedWorkshopId, setSelectedWorkshopId] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [assessmentName, setAssessmentName] = useState("");
  const [isPublishing, setIsPublishing] = useState(false);

  // Fetch assessment, proposals, users, module members, workshops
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

  // Fetch published groups and members for selected workshop
  const fetchGroupsAndMembers = async () => {
  if (!selectedWorkshopId) {
    setPublishedGroups([]);
    return;
  }

      try {
        const [groupsRes, membersRes] = await Promise.all([
          API.get(`/groups?AssessmentID=${AssessmentID}`),
          API.get(`/groupmembers?AssessmentID=${AssessmentID}`),
        ]);

        if (!groupsRes.isSuccess || !membersRes.isSuccess) {
          setPublishedGroups([]);
          return;
        }

        const selectedWorkshop = workshops.find(
          (w) => String(w.id) === selectedWorkshopId
        );
        const workshopCode = selectedWorkshop?.name || selectedWorkshopId;

        const filteredGroups = groupsRes.result.filter(
          (g) =>
            g.GroupName.includes(workshopCode) &&
            g.GroupAssessmentID === Number(AssessmentID)
        );

        const allGroupMembers = membersRes.result;

        const groupsWithMembers = filteredGroups.map((group) => {
          const members = allGroupMembers.filter(
            (m) => m.GroupmemberGroupID === group.GroupID
          );

          const mappedMembers = members
            .map((m) => allUsers.find((u) => u.UserID === m.GroupmemberUserID))
            .filter(Boolean)
            .filter(
              (v, i, a) => a.findIndex((u) => u.UserID === v.UserID) === i
            );

          return { groupName: group.GroupName, members: mappedMembers };
        });

        setPublishedGroups(groupsWithMembers);
      } catch (error) {
        console.error("Error fetching published groups:", error);
        setPublishedGroups([]);
      }
    };

    useEffect(() => {
  fetchGroupsAndMembers();
}, [selectedWorkshopId, AssessmentID, workshops, allUsers]);

  // Available students exclude draft and published members
  const availableStudents = (() => {
    if (!selectedWorkshopId || !moduleMembers.length) return [];

    const workshopStudentIDs = moduleMembers
      .filter((m) => m.ModulememberWorkshopID.toString() === selectedWorkshopId)
      .map((m) => m.ModulememberUserID);

    const assignedStudentIDs = new Set([
      ...Object.values(groups)
        .flat()
        .map((s) => s.UserID),
      ...publishedGroups.flatMap((g) => g.members.map((s) => s.UserID)),
    ]);

    return workshopStudentIDs
      .filter((id) => !assignedStudentIDs.has(id))
      .map((id) => allUsers.find((user) => user.UserID === id))
      .filter(Boolean);
  })();

  // Proposal groups
  useEffect(() => {
    if (!selectedWorkshopId || !moduleMembers.length) {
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

    const groupedProposals = {};
    acceptedProposals.forEach((p) => {
      if (!groupedProposals[p.ProposerID])
        groupedProposals[p.ProposerID] = [p.ProposerID];
      groupedProposals[p.ProposerID].push(p.ProposeeID);
    });

    setProposalGroups(Object.values(groupedProposals));
  }, [selectedWorkshopId, allProposals, moduleMembers, AssessmentID]);

  // Drag/drop logic
  const handleDrop = (
    id,
    sourceContainerId,
    destinationContainerId,
    dataStudents = []
  ) => {
    if (sourceContainerId === destinationContainerId) return;

    if (
      destinationContainerId !== "available" &&
      groups[destinationContainerId] &&
      groups[destinationContainerId].length >= 5
    ) {
      alert("A group cannot have more than 5 students.");
      return;
    }

    let studentsToMove = [];

    if (sourceContainerId === "available") {
      const student = allUsers.find((s) => s.UserID.toString() === id);
      if (!student) return;
      studentsToMove = [student];
    } else if (sourceContainerId === "proposalGroups") {
      if (!dataStudents.length) return;
      studentsToMove = dataStudents
        .map((sId) => allUsers.find((s) => s.UserID.toString() === sId))
        .filter(Boolean);

      setProposalGroups((prev) =>
        prev
          .map((group) =>
            group.filter((sId) => !dataStudents.includes(sId.toString()))
          )
          .filter((group) => group.length > 0)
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

    if (destinationContainerId !== "available") {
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

  const handleDisbandGroup = (groupKey) => {
  setGroups((prev) => {
    const groupMembers = prev[groupKey] || [];
    const { [groupKey]: _, ...rest } = prev;
    return rest;
  });
};

  const handlePublishGroups = async () => {
    if (isPublishing) return;
    setIsPublishing(true);

    const incompleteGroups = Object.values(groups).filter(
      (members) => members.length < 5
    );
    if (incompleteGroups.length > 0) {
      alert("All groups must have exactly 5 students before publishing.");
      setIsPublishing(false);
      return;
    }

    const selectedWorkshop = workshops.find(
      (w) => String(w.id) === String(selectedWorkshopId)
    );
    const workshopCode = selectedWorkshop?.name || selectedWorkshopId;

    const assessmentId = Number(AssessmentID) || null;
    const moduleID = moduleMembers.length
      ? moduleMembers[0].ModulememberModuleID
      : null;
    const moduleName = moduleMembers.length
      ? moduleMembers[0].ModulememberModuleName
      : "";

    const groupKeys = Object.keys(groups);
    const created = [];

    // Fetch existing groups for naming
    const existingGroupsRes = await API.get(
      `/groups?AssessmentID=${AssessmentID}`
    );
    const existingGroups = existingGroupsRes.isSuccess
      ? existingGroupsRes.result
      : [];

    // Create a running list that includes both existing and newly created groups
    let allGroups = [...existingGroups];

    for (let key of groupKeys) {
      const members = groups[key] || [];
      if (!members.length) continue;

      // Calculate used numbers from ALL groups (existing + newly created in this session)
      const usedNumbers = allGroups
        .filter((g) => g.GroupName.includes(workshopCode)) // Filter by workshop code first
        .map((g) => {
          const match = g.GroupName.match(new RegExp(`${workshopCode}(\\d+)$`));
          return match ? parseInt(match[1], 10) : 0;
        })
        .filter((n) => n > 0);

      const nextNumber = usedNumbers.length ? Math.max(...usedNumbers) + 1 : 1;
      const groupName = `${workshopCode}${nextNumber}`;

      const groupPayload = {
        GroupName: groupName,
        GroupAssessmentID: assessmentId,
        GroupAssessmentName: assessmentName,
        GroupModuleID: moduleID,
        GroupModuleName: moduleName,
      };

      const groupRes = await API.post("/groups", groupPayload);
      const createdGroupId = groupRes?.result?.[0]?.GroupID || null;

      if (createdGroupId) {
        created.push({ key, groupId: createdGroupId, members, groupName });

        // Add the newly created group to our running list for next iteration
        allGroups.push({
          GroupID: createdGroupId,
          GroupName: groupName,
          GroupAssessmentID: assessmentId,
        });
      }
    }

    // ...existing code for posting members...
    for (const g of created) {
      const { groupId, members, groupName } = g;
      if (!members.length) continue;

      await Promise.all(
        members.map((student) =>
          API.post("/groupmembers", {
            GroupmemberGroupID: groupId,
            GroupmemberUserID: student.UserID,
            GroupmemberGroupName: groupName,
            GroupmemberUserName: `${student.UserFirstname || ""} ${
              student.UserLastname || ""
            }`.trim(),
          })
        )
      );
    }

    setGroups({});
    setIsPublishing(false);
    alert(`Successfully published ${created.length} groups.`);

    await fetchGroupsAndMembers(); 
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
            onChange={(e) => {setSelectedWorkshopId(e.target.value);
              setGroups({});
            }}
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
              buttonText={isPublishing ? "Publishing..." : "Publish Groups"}
              onClick={handlePublishGroups}
              disabled={isPublishing}
            />
            <Action.Add
              showText
              buttonText="Add New Group"
              onClick={handleAddNewGroup}
              disabled={isPublishing}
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
              className="group-container full-height scrollable"
            >
              <h3>Available Students</h3>
              <div className="group-droppable-area scrollable-content">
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

          {/* Draft Groups */}
          <div className="groups-pane">
            {Object.keys(groups).map((key, index) => (
              <Droppable
                key={key}
                id={key}
                onDrop={handleDrop}
                className="group-container"
              >
                <div className="group-header">
                  <h3>{`Group ${index + 1}`}</h3>
                  <div className="group-actions">
                    <button
                      type="button"
                      className="disband-btn"
                      onClick={() => handleDisbandGroup(key)}
                    >
                      Disband
                    </button>
                  </div>
                </div>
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

          {/* Published Groups */}
          <div className="groups-pane">
            {publishedGroups.map((g, index) => (
              <div key={index} className="group-container published">
                <div className="group-header">
                  <h3>{g.groupName}</h3>
                </div>
                <div className="group-droppable-area">
                  {g.members.length ? (
                    g.members.map((student) => (
                      <div key={student.UserID} className="student-card">
                        <img
                          src={student.UserImageURL}
                          alt={student.UserName}
                          className="student-avatar"
                        />
                        <p>
                          {student.UserFirstname} {student.UserLastname}
                        </p>
                      </div>
                    ))
                  ) : (
                    <div className="empty-group-placeholder">No students</div>
                  )}
                </div>
              </div>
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
