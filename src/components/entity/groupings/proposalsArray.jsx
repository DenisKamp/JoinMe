import { Droppable, Draggable } from "../../UI/DragAndDrop.jsx";
import "../../views/Grouping.scss";

function ProposalArray({ allUsers, proposalGroups, handleDrop, publishedStudentIDs = new Set() }) {

  const proposalGroupsWithStudents = proposalGroups
    .map(group => {
      // Map IDs -> student objects
      const students = group
        .map(studentId => allUsers.find(s => s.UserID === studentId))
        .filter(Boolean)
        .filter(s => !publishedStudentIDs.has(s.UserID));

      // Deduplicate by UserID
      const uniqueStudents = Array.from(
        new Map(students.map(s => [s.UserID, s])).values()
      );

      return uniqueStudents;
    })
    .filter(group => group.length > 0);

  if (!proposalGroupsWithStudents.length) return null;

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
                onDrop={(id, source, destination, dataStudents) =>
                  handleDrop(id, source, destination, dataStudents)
                }
                className="proposal-group-box"
              >
                <h4>Group {index + 1}</h4>
                <div className="group-droppable-area">
                  {group.map(student => (
                    <div key={student.UserID} className="student-card">
                      <img
                        src={student.UserImageURL}
                        alt={student.UserFirstname}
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