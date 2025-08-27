export function Draggable({ id, sourceContainerId, className, children, dataStudents = [] }) {
  const handleDragStart = (event) => {
    event.dataTransfer.setData("text", id);
    event.dataTransfer.setData("sourceContainerId", sourceContainerId);
    event.dataTransfer.setData("dataStudents", JSON.stringify(dataStudents));
    event.dataTransfer.effectAllowed = "move";
  };

  return (
    <div
      id={id}
      draggable="true"
      onDragStart={handleDragStart}
      className={className}
    >
      {children}
    </div>
  );
}

export function Droppable({ id, onDrop, className, children }) {
  const handleDragOver = (event) => event.preventDefault();

  const handleDrop = (event) => {
    event.preventDefault();

    const text = event.dataTransfer.getData("text");
    const sourceContainerId = event.dataTransfer.getData("sourceContainerId");

    let dataStudents = [];
    const dataStudentsStr = event.dataTransfer.getData("dataStudents");
    if (dataStudentsStr) {
      try {
        dataStudents = JSON.parse(dataStudentsStr);
      } catch (err) {
        console.error("Failed to parse dataStudents", err);
      }
    }

    onDrop(text, sourceContainerId, id, dataStudents);
  };

  return (
    <div id={id} onDragOver={handleDragOver} onDrop={handleDrop} className={className}>
      {children}
    </div>
  );
}