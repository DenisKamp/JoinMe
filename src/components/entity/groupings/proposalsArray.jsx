import { useState, useEffect } from "react";
import API from "../../api/API.js";
import { Draggable, Droppable } from "../../UI/DragAndDrop.jsx";
import "../../views/Grouping.scss";

function ProposalArray({ selectedWorkshopId, allUsers, moduleMembers, handleDrop }) {
  const [groupProposals, setGroupProposals] = useState([]);

  const fetchProposals = async () => {
    const res = await API.get("/proposals");
    if (res.isSuccess) {
      const filteredProposals = res.result.filter(p => p.ProposalConfirmationID === 1);

      const workshopStudentIDs = moduleMembers
        .filter(m => m.ModulememberWorkshopID.toString() === selectedWorkshopId)
        .map(m => m.ModulememberUserID);

      const workshopProposals = filteredProposals.filter(
        p => workshopStudentIDs.includes(p.ProposerID) && workshopStudentIDs.includes(p.ProposeeID)
      );

      const grouped = {};
      workshopProposals.forEach(proposal => {
        if (!grouped[proposal.ProposerID]) grouped[proposal.ProposerID] = [proposal.ProposerID];
        grouped[proposal.ProposerID].push(proposal.ProposeeID);
      });

      setGroupProposals(Object.values(grouped));
    }
  };

  useEffect(() => {
    if (selectedWorkshopId) fetchProposals();
    else setGroupProposals([]);
  }, [selectedWorkshopId]);

  const proposalGroupsWithStudents = groupProposals.map(group =>
    group.map(studentId => allUsers.find(s => s.UserID === studentId)).filter(Boolean)
  );

  return (
    <>
      <h3>Proposal Groups</h3>
      <div className="proposal-groups-container">
        {proposalGroupsWithStudents.map((group, index) => {
          const groupId = `proposalGroup${index}`;
          const studentIds = group.map(s => s.UserID.toString());

          return (
            <Draggable
              key={groupId}
              id={groupId}
              sourceContainerId="proposalGroups"
              dataStudents={studentIds}
              className="proposal-group-draggable"
            >
              <Droppable
                id={groupId}
                onDrop={(id, source, destination, dataStudents) => handleDrop(id, source, destination, dataStudents)}
                className="proposal-group-box"
              >
                <h4>Group {index + 1}</h4>
                <div className="group-droppable-area">
                  {group.map(student => (
                    <div key={student.UserID} className="student-card">
                      <img src={student.UserImageURL} alt={student.UserFirstname} className="student-avatar" />
                      <p>{student.UserFirstname} {student.UserLastname}</p>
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