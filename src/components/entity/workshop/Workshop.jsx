import { useState, useEffect } from "react";
import API from "../../api/API";
import "./Workshop.scss";

export const WorkshopDetails = (loggedInUser, selectedAssessmentID) => {
  const [workshopStudents, setWorkshopStudents] = useState([]);
  const [loadingWorkshopStudents, setLoadingWorkshopStudents] = useState(true);
  const [workshopName, setWorkshopName] = useState("");

  const [assessment, setAssessment] = useState(null);

  useEffect(() => {
    const fetchWorkshopAndAssessmentData = async () => {
      setLoadingWorkshopStudents(true);

      const assessmentRes = await API.get(
        `/assessments/${selectedAssessmentID}`
      );

      const currentAssessment = assessmentRes.result[0];
      setAssessment(currentAssessment);
      const moduleID = currentAssessment.AssessmentModuleID;

      const userModulesRes = await API.get(
        `/modulemembers/User/${loggedInUser.UserID}`
      );
      if (!userModulesRes.isSuccess) {
        setWorkshopStudents([]);
        setLoadingWorkshopStudents(false);
        return;
      }

      const currentUserMembership = userModulesRes.result.find(
        (m) => m.ModulememberModuleID === moduleID
      );

      const workshopID = currentUserMembership?.ModulememberWorkshopID;
      setWorkshopName(
        currentUserMembership?.ModulememberWorkshopName ||
          "No workshop assigned"
      );

      if (!workshopID) {
        setWorkshopStudents([]);
        setLoadingWorkshopStudents(false);
        return;
      }

      const allMembersRes = await API.get("/modulemembers");
      if (!allMembersRes.isSuccess) {
        setLoadingWorkshopStudents(false);
        return;
      }

      const allStudentsRes = await API.get("/Users/Student");
      if (!allStudentsRes.isSuccess) {
        setLoadingWorkshopStudents(false);
        return;
      }

      const workshopMemberIDs = allMembersRes.result
        .filter(
          (m) =>
            m.ModulememberModuleID === moduleID &&
            m.ModulememberWorkshopID === workshopID &&
            m.ModulememberUserID !== loggedInUser.UserID
        )
        .map((m) => m.ModulememberUserID);

      const filteredStudents = allStudentsRes.result.filter((student) =>
        workshopMemberIDs.includes(student.UserID)
      );

      setWorkshopStudents(filteredStudents);
      setLoadingWorkshopStudents(false);
    };

    if (loggedInUser && selectedAssessmentID) {
      fetchWorkshopAndAssessmentData();
    }
  }, [loggedInUser, selectedAssessmentID]);
  return {
    workshopStudents,
    loadingWorkshopStudents,
    workshopName,
    assessment,
  };
};
