import { useState,useEffect } from 'react';
import { Card, CardContainer } from '../UI/Card.jsx';
import './Student.scss';


function Student() {
// Initialisation....................
const newStudent={
  UserFirstname: "Nathan",
  UserLastname: "Olsson",
  UserEmail: "K999999@kingston.ac.uk",
  UserRegistered: 0,
  UserLevel: 4,
  UserYearID: 1,
  UserUserTypeID: 2,
  UserImageURL: "https://images.generated.photos/evdpMs0ZUOoMA0ACfCy98zzmy347YQxRmrPCWHp3v0g/rs:fit:256:256/czM6Ly9pY29uczgu/Z3Bob3Rvcy1wcm9k/LnBob3Rvcy92M18w/MzUzMTEyLmpwZw.jpg",
  UserUserTypeName: "Student",
  UserYearName: "2022-23"
};
const loggedInUserGroup=13;
const apiURL='https://softwarehub.uk/unibase/api'; 
const myGroupEndpoint=`${apiURL}/Users/groups/${loggedInUserGroup}` ;
// State.............................

const [students, setStudents] = useState(null);

const apiGet= async(myGroupEndpoint)=>{
const response= await fetch(myGroupEndpoint);
const result=await response.json();
setStudents(result);
};
useEffect(()=>{
    apiGet(myGroupEndpoint);
},[myGroupEndpoint]);

// Handlers..........................
const handleAdd=(student)=>{
  student.UserID=Math.floor(10000*Math.random());
  
  setStudents([...students,newStudent]);
  console.log(`Length of students : ${students.length}`);
  


};
// View..............................

    return(
        <>
        <h1>Students</h1>
        {
          !students
          ?<p>Loading...</p>
          :
        
       <>
        <CardContainer>
          {
              students.map((student)=>{
                return(
                  <div className='studentCard' key={student.UserEmail}>
                  <div className='card'>
                    <p >{student.UserEmail.substring(0,8)}</p>
                    <p >{`${student.UserFirstname} ${student.UserLastname}`}</p>
                    <img src={student.UserImageURL} />
                  </div>
                  </div>
                 )
              })
          }
        </CardContainer>
        <button onClick={()=>handleAdd(newStudent)}>Add student</button>
        </>
 }
        </>
    );
}
export default Student;