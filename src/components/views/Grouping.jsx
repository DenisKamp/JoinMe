import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import API from "../api/API";
import GroupingFetch from "../entity/groupings/groupingFetch.jsx";
import AvailableStudents from "../entity/groupings/AvailableStudents.jsx";
import PublishedStudentIds from "../entity/groupings/publishedStudentIds.jsx";
import {
  dropHandler,
  publishGroupsHandler,
  addNewGroupHandler,
  disbandGroupHandler,
} from "../entity/groupings/GroupHandlers.jsx";
import ProposalArray from "../entity/groupings/proposalsArray.jsx";
import AvailableStudentsRender from "../entity/groupings/AvailableStudentsRender.jsx";
import { Draggable, Droppable } from "../UI/DragAndDrop.jsx";
import Action from "../UI/Actions";
import "./Grouping.scss";
import DraftGroupsRender from "../entity/groupings/DraftGroupsRender.jsx";

function Grouping() {
  const { AssessmentID } = useParams();

  const [allProposals, setAllProposals] = useState([]);
  const [allUsers, setAllUsers] = useState([]);
  const [moduleMembers, setModuleMembers] = useState([]);
  const [workshops, setWorkshops] = useState([]);

  const [groups, setGroups] = useState({});
  const [proposalGroups, setProposalGroups] = useState([]);
  const [publishedGroups, setPublishedGroups] = useState([]);
  const [selectedWorkshopId, setSelectedWorkshopId] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [assessmentName, setAssessmentName] = useState("");
  const [isPublishing, setIsPublishing] = useState(false);

  const publishedStudentIDs = PublishedStudentIds({
    publishedGroups,
    setIsLoading,
    AssessmentID,
    API,
    setAssessmentName,
    setAllProposals,
    setAllUsers,
    setModuleMembers,
    setWorkshops,
    useEffect,
  });

  const fetchGroupsAndMembers = GroupingFetch({
    selectedWorkshopId,
    setPublishedGroups,
    AssessmentID,
    workshops,
    API,
    allUsers,
    useEffect,
  });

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
      ...proposalGroups.flat().map((id) => Number(id)),
    ]);

    return workshopStudentIDs
      .filter((id) => !assignedStudentIDs.has(id))
      .map((id) => allUsers.find((user) => user.UserID === id))
      .filter(Boolean);
  })();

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

  const { handleAddNewGroup } = addNewGroupHandler({ setGroups });
  const { handleDisbandGroup } = disbandGroupHandler({ setGroups });
  const { handleDrop } = dropHandler({
    groups,
    allUsers,
    setProposalGroups,
    setGroups,
  });
  const { handlePublishGroups } = publishGroupsHandler({
    isPublishing,
    setIsPublishing,
    groups,
    workshops,
    selectedWorkshopId,
    AssessmentID,
    moduleMembers,
    API,
    assessmentName,
    fetchGroupsAndMembers,
    setGroups,
    isLoading,
  });

  return (
    <>
      <h1>Grouping for {assessmentName}</h1>

      <div className="grouping-controls">
        <div className="workshop-selector">
          <label htmlFor="workshop-select">Select Workshop:</label>
          <select
            id="workshop-select"
            value={selectedWorkshopId}
            onChange={(e) => {
              setSelectedWorkshopId(e.target.value);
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
            <AvailableStudentsRender
              handleDrop={handleDrop}
              availableStudents={availableStudents}
            />
          </div>

          {/* Proposal Groups */}
          <div className="students-pane">
            <ProposalArray
              selectedWorkshopId={selectedWorkshopId}
              allUsers={allUsers}
              proposalGroups={proposalGroups}
              setProposalGroups={setProposalGroups}
              handleDrop={handleDrop}
              publishedStudentIDs={publishedStudentIDs}
            />
          </div>

          {/* Draft Groups */}
          <div className="groups-pane">
            <DraftGroupsRender
              Object={Object}
              handleDrop={handleDrop}
              groups={groups}
              handleDisbandGroup={handleDisbandGroup}
            />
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
