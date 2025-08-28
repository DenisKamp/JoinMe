function PublishedStudentIds({
  publishedGroups,
  setIsLoading,
  AssessmentID,
  API,
  setAssessmentName,
  setAllProposals,
  setAllUsers,
  setModuleMembers,
  setWorkshops,
  useEffect,
}) {
  const publishedStudentIDs = new Set(
    publishedGroups.flatMap((g) => g.members.map((s) => s.UserID))
  );
  useEffect(() => {
    const fetchAllData = async () => {
      setIsLoading(true);
      const assessmentRes = await API.get(`/assessments/${AssessmentID}`);
      if (!assessmentRes.isSuccess || !assessmentRes.result.length) {
        setIsLoading(false);
        return;
      }

      const currentAssessment = assessmentRes.result[0];
      setAssessmentName(currentAssessment.AssessmentName);
      const moduleID = currentAssessment.AssessmentModuleID;

      const [proposalsRes, usersRes, membersRes] = await Promise.all([
        API.get(`/proposals`),
        API.get(`/users`),
        API.get(`/modulemembers/module/${moduleID}`),
      ]);

      if (proposalsRes.isSuccess) setAllProposals(proposalsRes.result);
      if (usersRes.isSuccess) setAllUsers(usersRes.result);
      if (membersRes.isSuccess) {
        setModuleMembers(membersRes.result);

        const uniqueWorkshops = Array.from(
          new Map(
            membersRes.result
              .filter((m) => m.ModulememberWorkshopID)
              .map((m) => [
                m.ModulememberWorkshopID,
                {
                  id: m.ModulememberWorkshopID,
                  name: m.ModulememberWorkshopName,
                },
              ])
          ).values()
        ).sort((a, b) =>
          a.name.localeCompare(b.name, undefined, { numeric: true })
        );

        setWorkshops(uniqueWorkshops);
      }

      setIsLoading(false);
    };

    fetchAllData();
  }, [AssessmentID]);
}
export default PublishedStudentIds;
