import { useState, useEffect } from "react";
import { Card, CardContainer } from "../UI/Card.jsx";
import ReactPaginate from "react-paginate";
import { SearchBar } from "../UI/SearchBar.jsx";
import { SearchResultsList } from "../UI/SearchResultsList.jsx";

import "./Student.scss";

function Student() {
  const [page, setPage] = useState(1);
  const ItemsperPage = 24;
  const [results, setResults] = useState(null);

  // Initialisation....................
  const apiURL = "https://softwarehub.uk/unibase/api";
  const myGroupEndpoint = `${apiURL}/Users/Student?orderby=UserLastname`;
  // State.............................

  const [students, setStudents] = useState(null);

  const apiGet = async (myGroupEndpoint) => {
    const response = await fetch(myGroupEndpoint);
    const result = await response.json();
    setStudents(result);
  };
  useEffect(() => {
    apiGet(myGroupEndpoint);
  }, [myGroupEndpoint]);

  //calculating the total Pages needed
  const pageCount = students ? Math.ceil(students.length / ItemsperPage) : 0;
  const paginatedData = students
    ? students.slice((page - 1) * ItemsperPage, page * ItemsperPage)
    : [];

  const handlePageClick = (selectedItem) => {
    setPage(selectedItem.selected + 1);
  };

  // Handlers..........................

  // View..............................

  return (
    <>
      {!students ? (
        <p>Loading...</p>
      ) : (
        <>
          <div className="App">
            <div className="search-bar-container">
              <SearchBar setResults={setResults} />
              {results && results.length > 0 && (
                <SearchResultsList results={results} />
              )}
            </div>
          </div>
          <h1>Students</h1>
          <CardContainer>
            {(results && results.length > 0 ? results : paginatedData).map(
              (student) => (
                <div className="studentCard" key={student.UserEmail}>
                  <div>
                    <p>{student.UserEmail.substring(0, 8)}</p>
                    <p>{`${student.UserFirstname} ${student.UserLastname}`}</p>
                    <img src={student.UserImageURL} />
                  </div>
                </div>
              )
            )}
          </CardContainer>

          <ReactPaginate
            className="StudentPagination"
            previousLabel={"< Prev"}
            nextLabel={"Next >"}
            breakLabel={"..."}
            pageCount={pageCount}
            pageRangeDisplayed={3}
            onPageChange={handlePageClick}
          />
        </>
      )}
    </>
  );
}
export default Student;
