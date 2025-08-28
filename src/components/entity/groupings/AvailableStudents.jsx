function AvailableStudents({
  selectedWorkshopId,
  moduleMembers,
  groups,
  publishedGroups,
  proposalGroups,
  setProposalGroups,
  allUsers,
  allProposals,
  AssessmentID,
  useEffect,
}) {
  const availableStudents = (() => {
    if (!selectedWorkshopId || !moduleMembers.length) return [];

    const workshopStudentIDs = moduleMembers
      .filter((m) => m.ModulememberWorkshopID.toString() === selectedWorkshopId)
      .map((m) => m.ModulememberUserID);

    const assignedStudentIDs = new Set([
      ...Object.values(groups)
        .flat()
        .map((s) => s.UserID),
      ...publishedGroups.flatMap((g) => g.members.map((s) => s.UserID)),
      ...proposalGroups.flat().map((id) => Number(id)),
    ]);

    return workshopStudentIDs
      .filter((id) => !assignedStudentIDs.has(id))
      .map((id) => allUsers.find((user) => user.UserID === id))
      .filter(Boolean);
  })();

  useEffect(() => {
    if (!selectedWorkshopId || !moduleMembers.length) {
      setProposalGroups([]);
      return;
    }

    const workshopStudentIDs = moduleMembers
      .filter((m) => m.ModulememberWorkshopID.toString() === selectedWorkshopId)
      .map((m) => m.ModulememberUserID);

    const acceptedProposals = allProposals.filter(
      (p) =>
        p.ProposalAssessmentID.toString() === AssessmentID &&
        workshopStudentIDs.includes(p.ProposerID) &&
        workshopStudentIDs.includes(p.ProposeeID) &&
        p.ProposalConfirmationID === 1
    );

    const groupedProposals = {};
    acceptedProposals.forEach((p) => {
      if (!groupedProposals[p.ProposerID])
        groupedProposals[p.ProposerID] = [p.ProposerID];
      groupedProposals[p.ProposerID].push(p.ProposeeID);
    });

    setProposalGroups(Object.values(groupedProposals));
  }, [selectedWorkshopId, allProposals, moduleMembers, AssessmentID]);
  return availableStudents;
}
export default AvailableStudents;
