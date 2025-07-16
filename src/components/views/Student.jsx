import useLoad from "../api/useLoad.js";
import { useState } from "react";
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
  const myGroupEndpoint = `/Users/Student?orderby=UserLastname`;

  // State.............................
  const [students, loadingMessage] = useLoad(myGroupEndpoint);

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
        <p>{loadingMessage}</p>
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
