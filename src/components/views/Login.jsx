import { useNavigate } from "react-router-dom";
import { useAuth } from "../auth/useAuth.jsx";
import Action from "../UI/Actions.jsx";

function Login() {
  // Initialisation ------------------------
  const { login } = useAuth();
  const navigate = useNavigate();

  const student1 = {
    UserID: 276,
    UserFirstName: "Hashim",
    UserLastName: "Abdallah",
    UserEmail: "k1083353@kingston.ac.uk",
    UserRegistered: 0,
    UserLevel: 4,
    UserYearID: 1,
    UserUserTypeID: 2,
    UserImageURL:
      "https://images.generated.photos/eL1-OlKDqGf1IaL_b2O8aSj7osDX_eFVHZEoJ0f3ZV0/rs:fit:256:256/czM6Ly9pY29uczgu/Z3Bob3Rvcy1wcm9k/LnBob3Rvcy92M18w/NzYwNjc0LmpwZw.jpg",
    UserUserTypeName: "Student",
    UserYearName: "2022-23",
  };

  const student2 = {
    UserID: 277,
    UserFirstName: "Ahmad",
    UserLastName: "ABDUL KABEER",
    UserEmail: "K2990629@kingston.ac.uk",
    UserRegistered: 0,
    UserLevel: 4,
    UserYearID: 1,
    UserUserTypeID: 2,
    UserImageURL:
      "https://images.generated.photos/MisXC_ZEtY_OSQvatKbth6GyUEgjX9eS3hzX7J_9ODI/rs:fit:256:256/czM6Ly9pY29uczgu/Z3Bob3Rvcy1wcm9k/LnBob3Rvcy92M18w/NjQxNDMyLmpwZw.jpg",
    UserUserTypeName: "Student",
    UserYearName: "2022-23",
  };

 const student3 = {
    UserID: 338,
    UserFirstName: "Vijay",
    UserLastName: "CHOWDHURY",
    UserEmail: "K6442940@kingston.ac.uk",
    UserRegistered: 0,
    UserLevel: 4,
    UserYearID: 1,
    UserUserTypeID: 2,
    UserImageURL:
      "https://images.generated.photos/jX37IA2tPWH3xEC7wvrfh6TUtf5H66hlaXZATLRlx4M/rs:fit:256:256/czM6Ly9pY29uczgu/Z3Bob3Rvcy1wcm9k/LnBob3Rvcy92M18w/MTE0NjU3LmpwZw.jpg",
    UserUserTypeName: "Student",
    UserYearName: "2022-23",
  };
  const staff = {
    UserID: 820,
    UserFirstName: "Graeme",
    UserLastName: "Jones",
    UserEmail: "Ku06696@kingston.ac.uk",
    UserRegistered: 1,
    UserLevel: 0,
    UserYearID: null,
    UserUserTypeID: 1,
    UserImageURL:
      "https://images.generated.photos/9D-UqW8aOgfU3O7M_sTFe5VzWI_OT-cGHWWSmKXZY1g/rs:fit:256:256/czM6Ly9pY29uczgu/Z3Bob3Rvcy1wcm9k/LnBob3Rvcy92M18w/NDM2NDY4LmpwZw.jpg",
    UserUsertypeName: "Staff",
    UserYearName: null,
  };

  // State ---------------------------------
  // Handlers ------------------------------

  const handleStudent1 = () => {
    login(student1);
    navigate("/");
  };

  const handleStudent2 = () => {
    login(student2);
    navigate("/");
  };

   const handleStudent3 = () => {
    login(student3);
    navigate("/");
  };

  const handleStaff = () => {
    login(staff);
    navigate("/");
  };

  // View ----------------------------------
  return (
    <Action.Tray>
      <Action.DefaultAction
        showText
        buttonText="Login as student1"
        onClick={handleStudent1}
      />
      <Action.DefaultAction
        showText
        buttonText="Login as student2"
        onClick={handleStudent2}
      />
       <Action.DefaultAction
        showText
        buttonText="Login as student3"
        onClick={handleStudent3}
      />
      <Action.DefaultAction
        showText
        buttonText="Login as staff"
        onClick={handleStaff}
      />
    </Action.Tray>
  );
}

export default Login;
