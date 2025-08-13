import { useState } from "react";
import "./AccordionItem.scss";

function AccordionItem({ title, children, isOpen = false }) {
  const [expanded, setExpanded] = useState(isOpen);

  return (
    <div className="accordion-item">
      <div
        className={`accordion-header ${expanded ? "expanded" : ""}`}
        onClick={() => setExpanded(!expanded)}
      >
        <h3>{title}</h3>
        <span className="accordion-icon">{expanded ? "−" : "+"}</span>
      </div>
      {expanded && <div className="accordion-content">{children}</div>}
    </div>
  );
}

export default AccordionItem;
