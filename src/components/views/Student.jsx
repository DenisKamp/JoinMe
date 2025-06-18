import { useState, useEffect } from "react";
import { Card, CardContainer } from "../UI/Card.jsx";
import "./Student.scss";

function Student() {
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

  // Handlers..........................
  const handleAdd = (student) => {
    student.UserID = Math.floor(10000 * Math.random());

    setStudents([...students, newStudent]);
    console.log(`Length of students : ${students.length}`);
  };
  // View..............................

  return (
    <>
      <h1>Students</h1>
      {!students ? (
        <p>Loading...</p>
      ) : (
        <>
          <CardContainer>
            {students.map((student) => {
              return (
                <div className="studentCard" key={student.UserEmail}>
                  <div>
                    <p>{student.UserEmail.substring(0, 8)}</p>
                    <p>{`${student.UserFirstname} ${student.UserLastname}`}</p>
                  </div>
                </div>
              );
            })}
          </CardContainer>
          <div className="StudentListPagination">
            <a href="#">&laquo;</a>
            <a href="#">1</a>
            <a href="#">2</a>
            <a href="#">3</a>
            <a href="#">4</a>
            <a href="#">5</a>
            <a href="#">6</a>
            <a href="#">&raquo;</a>
          </div>
        </>
      )}
    </>
  );
}
export default Student;
