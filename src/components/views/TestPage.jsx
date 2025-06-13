import { Card, CardContainer } from "../UI/Card.jsx";
import "./TestPage.scss";
const modulelist = [
  {
    TestCardID: 1,
    TestCardName: "View Assesssments",
  },
  {
    TestCardID: 2,
    TestCardName: "View Group Requests",
  },
  { TestCardID: 3, TestCardName: "View Groups" },
];
function Modules() {
  //Initialization--------
  //State------------------------
  //Handlers-----------------------
  //view-------------------------------
  return (
    <>
      <h1>User Selection</h1>
      <div className="CardContainer">
        {modulelist.map((option) => {
          return (
            <div className="optionCard" key={option.TestCardID}>
              <Card>
                <p>{option.TestCardName}</p>
                <p>Icon Image</p>
              </Card>
            </div>
          );
        })}
      </div>
    </>
  );
}
export default Modules;
