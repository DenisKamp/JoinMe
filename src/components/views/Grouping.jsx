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

  const availableStudents = AvailableStudents({
    selectedWorkshopId,
    moduleMembers,
    groups,
    publishedGroups,
    proposalGroups,
    setProposalGroups,
    allUsers,
    allProposals,
    AssessmentID,
    useEffect,
  });

  const handleDrop = dropHandler({
    groups,
    allUsers,
    setProposalGroups,
    setGroups,
  });

  const handleAddNewGroup = addNewGroupHandler({ setGroups });

  const handleDisbandGroup = disbandGroupHandler({ setGroups });

  const handlePublishGroups = publishGroupsHandler({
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
              publishedStudentIDs={publishedStudentIDs}
            />
          </div>

          {/* Draft Groups */}
          <div className="groups-pane">
            {Object.keys(groups).map((key, index) => (
              <DraftGroupsRender
                key={key}
                handleDrop={handleDrop}
                index={index}
                groups={groups}
                handleDisbandGroup={handleDisbandGroup}
              />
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
