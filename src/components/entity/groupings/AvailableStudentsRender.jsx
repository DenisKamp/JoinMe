import { Droppable, Draggable } from "../../UI/DragAndDrop.jsx";

function AvailableStudentsRender({ handleDrop, availableStudents = [] }) {
  return (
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
          <div className="empty-group-placeholder">No students available</div>
        )}
      </div>
    </Droppable>
  );
}

export default AvailableStudentsRender;
