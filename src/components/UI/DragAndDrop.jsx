export function Draggable({ id, sourceContainerId, className, children }) {
  const handleDragStart = (event) => {
    
    event.dataTransfer.setData("text", id);
    event.dataTransfer.setData("sourceContainerId", sourceContainerId);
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
  const handleDragOver = (event) => {
    event.preventDefault(); 
  };

  const handleDrop = (event) => {
    event.preventDefault();
    
    const text = event.dataTransfer.getData("text");
    const sourceContainerId = event.dataTransfer.getData("sourceContainerId");
    

    onDrop(text, sourceContainerId, id);
  };

  return (
    <div id={id} onDragOver={handleDragOver} onDrop={handleDrop} className={className}>
      {children}
    </div>
  );
}