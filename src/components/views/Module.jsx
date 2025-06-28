import { Card, CardContainer } from "../UI/Card.jsx";
import "./Module.scss";
import { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";

function Modules() {
  //Initialization--------
  const apiURL = "https://softwarehub.uk/unibase/api";
  const myGroupEndpoint = `${apiURL}/modules`;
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
                  <p>{module.ModuleName}</p>
                  <img src={module.ModuleImageURL} />
                  <NavLink to={`/assessment/${module.ModuleID}`} className="cardButton">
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
