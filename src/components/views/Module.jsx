import { Card, CardContainer } from "../UI/Card.jsx";
import {useAuth} from '../auth/useAuth.jsx';
import "./Module.scss";
import { useState, useEffect} from "react";
import { NavLink } from "react-router-dom";

function Modules() {
  //Initialization--------
  const {loggedInUser} = useAuth();
  const apiURL = "https://softwarehub.uk/unibase/api";
  const myGroupEndpoint = loggedInUser.UserUserTypeID === 1 
  ? `${apiURL}/modules/leader/${loggedInUser.UserID}`
  : `${apiURL}/modules/users/${loggedInUser.UserID}`;
  //State------------------------
  const [modules, setModules] = useState(null);

  const apiGet = async (myGroupEndpoint) => {
    const response = await fetch(myGroupEndpoint);
    const result = await response.json();
    setModules(result);
  };
  useEffect(() => {
    apiGet(myGroupEndpoint);
  }, [myGroupEndpoint]);

  //Handlers-----------------------

  //view-------------------------------
  return (
    <>
      <h1>Modules</h1>
      <CardContainer>
        {!modules ? (
          <p>Loading...</p>
        ) : (
          modules.map((module) => {
            return (
              <div className="moduleCard" key={module.ModuleID}>
                <Card>
                  <p>{module.ModuleCode}</p>
                  <p className="Title">{module.ModuleName}</p>
                  <img src={module.ModuleImageURL} />
                  <NavLink to={`/assessment/${module.ModuleID}`} className="cardButton">
                    View Assessment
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
