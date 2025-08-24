import { useState, useEffect } from "react";
import API from "../../api/API.js";
import { Draggable, Droppable } from "../../UI/DragAndDrop.jsx";
import "../../views/Grouping.scss";

function ProposalArray({ selectedWorkshopId, allUsers, moduleMembers }) {
  const myProposalEndpoint = "/proposals";
  const [groupProposals, setGroupProposals] = useState([]);

  const fetchProposals = async () => {
    const res = await API.get(myProposalEndpoint);
    if (res.isSuccess) {
      // Only keep proposals with confirmation
      const filteredProposals = res.result.filter(
        (proposalGroup) => proposalGroup.ProposalConfirmationID === 1
      );

      // Filter to this workshop's members
      const workshopStudentIDs = moduleMembers
        .filter((m) => m.ModulememberWorkshopID.toString() === selectedWorkshopId)
        .map((m) => m.ModulememberUserID);

      const workshopProposals = filteredProposals.filter(
        (p) =>
          workshopStudentIDs.includes(p.ProposerID) &&
          workshopStudentIDs.includes(p.ProposeeID)
      );

      // Group by proposer
      const grouped = {};
      workshopProposals.forEach((proposal) => {
        if (!grouped[proposal.ProposerID]) {
          grouped[proposal.ProposerID] = [proposal.ProposerID];
        }
        grouped[proposal.ProposerID].push(proposal.ProposeeID);
      });

      setGroupProposals(Object.values(grouped));
    }
  };

  useEffect(() => {
    if (selectedWorkshopId) {
      fetchProposals();
    } else {
      setGroupProposals([]);
    }
  }, [selectedWorkshopId]);

  // Convert to full student objects
  const proposalGroupsWithStudents = groupProposals.map((group) =>
    group
      .map((studentId) => allUsers.find((s) => s.UserID === studentId))
      .filter(Boolean)
  );

  return (
    <>
      <h3>Proposal Groups</h3>
      <div className="proposal-groups-container">
        {proposalGroupsWithStudents.map((group, index) => {
          const groupId = `proposalGroup${index}`;
          return (
            <Draggable
              key={groupId}
              id={groupId}
              sourceContainerId="proposalGroups"
              className="proposal-group-draggable"
            >
              <Droppable
                id={groupId}
                onDrop={(studentId, source, destination) => {
                  console.log(
                    `Dropped student ${studentId} from ${source} to ${destination}`
                  );
                }}
                className="proposal-group-box"
              >
                <h4>Group {index + 1}</h4>
                <div className="group-droppable-area">
                  {group.map((student) => (
                    <div key={student.UserID} className="student-card">
                      <img
                        src={student.UserImageURL}
                        alt={student.UserFirstName}
                        className="student-avatar"
                      />
                      <p>
                        {student.UserFirstname} {student.UserLastname}
                      </p>
                    </div>
                  ))}
                </div>
              </Droppable>
            </Draggable>
          );
        })}
      </div>
    </>
  );
}

export default ProposalArray;