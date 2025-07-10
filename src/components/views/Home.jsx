import "./Home.scss";
import studentIMG from "../UI/studentsImage.png";
function Home() {
  return (
    <>
      <h1>Welcome to JoinMe Application</h1>

      <p>
        This is an app which is used by the students to join and create their
        own groups. The lecturers will be able to create assessments for their
        modules for the students to work on.{" "}
      </p>
      <img src={studentIMG} alt="Student" className="home-image" />
    </>
  );
}

export default Home;
