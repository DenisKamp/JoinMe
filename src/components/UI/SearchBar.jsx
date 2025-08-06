import { useState } from "react";
import { FaSearch } from "react-icons/fa";
import "./SearchBar.scss";

export const SearchBar = ({ setResults, studentList }) => {
  const [input, setInput] = useState("");

const filterData = (value) => {
    const searchTerm = value.toLowerCase();

    if (!value || !studentList) {
      setResults([]);
      return;
    }
    
    
    const results = studentList.filter((user) => {
      return (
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
  };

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
