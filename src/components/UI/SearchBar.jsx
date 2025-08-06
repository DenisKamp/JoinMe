import { useState, useEffect } from "react";
import { FaSearch } from "react-icons/fa";
import { useParams } from "react-router-dom";
import "./SearchBar.scss";

export const SearchBar = ({
  setResults,
  studentList,
  proposals = [],
  currentUserID,
}) => {
  const [input, setInput] = useState("");
  const { selectedAssessmentID } = useParams();

  const filterData = (value) => {
    const searchTerm = value.toLowerCase();

    if (!value || !studentList) {
      setResults([]);
      return;
    }

    const invitedUserIDs = proposals
      .filter(
        (p) =>
          p.ProposerID === currentUserID &&
          p.ProposalAssessmentID === Number(selectedAssessmentID)
      )
      .map((p) => p.ProposeeID);

    const results = studentList.filter((user) => {
      if (invitedUserIDs.includes(user.UserID)) {
        return false;
      }
      return (
        user &&
        ((user.UserFirstname &&
          user.UserFirstname.toLowerCase().includes(searchTerm)) ||
          (user.UserLastname &&
            user.UserLastname.toLowerCase().includes(searchTerm)) ||
          (user.UserEmail && user.UserEmail.toLowerCase().includes(searchTerm)))
      );
    });

    setResults(results);
  };

  useEffect(() => {
    if (input) {
      filterData(input);
    }
  }, [proposals]);

  const handleChange = (value) => {
    setInput(value);
    filterData(value);
  };

  return (
    <div className="input-wrapper">
      <FaSearch id="search-icon" />
      <input
        placeholder="Type to search..."
        value={input}
        onChange={(e) => handleChange(e.target.value)}
      />
    </div>
  );
};
