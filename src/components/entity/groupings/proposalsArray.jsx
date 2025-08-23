import { useState } from "react";
import { useEffect } from "react";
import API from "../../api/API.js";
import { Draggable, Droppable } from "../../UI/DragAndDrop.jsx";
import "../../views/Grouping.scss";

function ProposalArray() {
  const myProposalEndpoint = "/proposals";
  const studentsEndpoint = "/users";
  const [groupProposals, setGroupProposals] = useState([]);
  const [students, setStudents] = useState([]);

  const fetchProposals = async () => {
    const res = await API.get(myProposalEndpoint);
    if (res.isSuccess) {
      const filteredProposals = res.result.filter((proposalGroup) => {
        return proposalGroup.ProposalConfirmationID === 1;
      });

      const grouped = {};
      filteredProposals.forEach((proposal) => {
        if (!grouped[proposal.ProposerID]) {
          grouped[proposal.ProposerID] = [proposal.ProposerID];
        }
        grouped[proposal.ProposerID].push(proposal.ProposeeID);
      });

      const finalArray = Object.values(grouped);
      setGroupProposals(finalArray);
    }
  };
  useEffect(() => {
    fetchProposals();
  }, []);

  const fetchStudents = async () => {
    const res = await API.get(studentsEndpoint);
    if (res.isSuccess) {
      setStudents(res.result);
    }
  };

  useEffect(() => {
    fetchProposals();
    fetchStudents();
  }, []);

  const studentDetails = groupProposals.map((student) => {
    const counter = 0;
    const studentInfo = students.map((s) => {
      if (s.UserID === student[counter].ProposerID || s.UserID === student.ProposeeID) {
        counter++
        return s;
      }
      return null;
    }})
  }


  return (
    <>
      <h3>Proposee</h3>
      <div className="group-droppable-area">
        {groupProposals.map((student) => (
          <Draggable
            key={student.ProposerID}
            id={student.ProposerID}
            sourceContainerId="available"
            className="student-card"
          >
            <img
              src={student.UserImageURL}
              alt={student.UserFirstname}
              className="student-avatar"
            />
            <p>{student[0]}</p>
          </Draggable>
          // MAKE SURE TO FIX IT SO IT CAN BE DROPPED TO GROUPS CONTAINER
        ))}
      </div>
    </>
  );
}

export default ProposalArray;
