import { Card, CardContainer } from "../UI/Card.jsx";
import { useAuth } from "../auth/useAuth.jsx";
import useLoad from "../api/useLoad.js";
import "./Module.scss";
import { NavLink } from "react-router-dom";

function Modules() {
  //Initialization--------
  const { loggedInUser } = useAuth();
  //const apiURL = "https://softwarehub.uk/unibase/api";
  const myModulesEndpoint =
    loggedInUser.UserUserTypeID === 1
      ? `/modules/leader/${loggedInUser.UserID}`
      : `/modules/users/${loggedInUser.UserID}`;
  //State------------------------
  const [modules, loadingMessage] = useLoad(myModulesEndpoint);

  //Handlers-----------------------

  //view-------------------------------
  return (
    <>
      <h1>Modules</h1>
      <CardContainer>
        {!modules ? (
          <p>{loadingMessage}</p>
        ) : (
          modules.map((module) => {
            return (
              <div className="moduleCard" key={module.ModuleID}>
                <Card>
                  <p>{module.ModuleCode}</p>
                  <p className="Title">{module.ModuleName}</p>
                  <img src={module.ModuleImageURL} />
                  <NavLink
                    to={`/assessment/${module.ModuleID}`}
                    className="cardButton"
                  >
                    View Module
                  </NavLink>
                </Card>
              </div>
            );
          })
        )}
      </CardContainer>
    </>
  );
}
export default Modules;
