// NEEEDS REFACTORING

import { useState } from "react";
import { FaSearch } from "react-icons/fa";

import "./SearchBar.scss";

export const SearchBar = ({ setResults }) => {
  const studentsEndpoint = "https://softwarehub.uk/unibase/api/Users/Student";
  const [input, setInput] = useState("");

  const fetchData = (value) => {
    fetch(studentsEndpoint)
      .then((response) => response.json())
      .then((json) => {
        const searchTerm = value.toLowerCase();
        const results = json.filter((user) => {
          return (
            value &&
            user &&
            ((user.UserFirstname &&
              user.UserFirstname.toLowerCase().includes(searchTerm)) ||
              (user.UserLastname &&
                user.UserLastname.toLowerCase().includes(searchTerm)) ||
              (user.UserEmail &&
                user.UserEmail.toLowerCase().includes(searchTerm)))
          );
        });
        setResults(results);
      });
  };

  const handleChange = (value) => {
    setInput(value);
    fetchData(value);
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
