import { Droppable, Draggable } from "../../UI/DragAndDrop.jsx";

function DraftGroupsRender({ Object, handleDrop, groups, handleDisbandGroup }) {
  return (
    <>
      {Object.keys(groups).map((key, index) => (
        <Droppable
          key={key}
          id={key}
          onDrop={handleDrop}
          className="group-container"
        >
          <div className="group-header">
            <h3>{`Group ${index + 1}`}</h3>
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
              <div className="empty-group-placeholder">Drop students here</div>
            )}
          </div>
          <div className="group-actions">
            <button
              type="button"
              className="disband-btn"
              onClick={() => handleDisbandGroup(key)}
            >
              Disband
            </button>
          </div>
        </Droppable>
      ))}
    </>
  );
}

export default DraftGroupsRender;
