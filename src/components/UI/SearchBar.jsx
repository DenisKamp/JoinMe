import { useState } from "react";
import { FaSearch } from "react-icons/fa";
import API from "../api/API";

import "./SearchBar.scss";

export const SearchBar = ({ setResults }) => {
  const [input, setInput] = useState("");

  const fetchData = async (value) => {
    const response = await API.get("/Users/Student");
    if (response.isSuccess) {
      const searchTerm = value.toLowerCase();
      const results = response.result.filter((user) => {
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
    } else {
      console.error(response.message);
    }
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
