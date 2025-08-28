function GroupingFetch({
  selectedWorkshopId,
  setPublishedGroups,
  AssessmentID,
  workshops,
  API,
  allUsers,
  useEffect,
}) {
  const fetchGroupsAndMembers = async () => {
    if (!selectedWorkshopId) {
      setPublishedGroups([]);
      return;
    }

    try {
      const [groupsRes, membersRes] = await Promise.all([
        API.get(`/groups?AssessmentID=${AssessmentID}`),
        API.get(`/groupmembers?AssessmentID=${AssessmentID}`),
      ]);

      if (!groupsRes.isSuccess || !membersRes.isSuccess) {
        setPublishedGroups([]);
        return;
      }

      const selectedWorkshop = workshops.find(
        (w) => String(w.id) === selectedWorkshopId
      );
      const workshopCode = selectedWorkshop?.name || selectedWorkshopId;

      const filteredGroups = groupsRes.result.filter(
        (g) =>
          g.GroupName.includes(workshopCode) &&
          g.GroupAssessmentID === Number(AssessmentID)
      );

      const allGroupMembers = membersRes.result;

      const groupsWithMembers = filteredGroups.map((group) => {
        const members = allGroupMembers.filter(
          (m) => m.GroupmemberGroupID === group.GroupID
        );

        const mappedMembers = members
          .map((m) => allUsers.find((u) => u.UserID === m.GroupmemberUserID))
          .filter(Boolean)
          .filter((v, i, a) => a.findIndex((u) => u.UserID === v.UserID) === i);

        return { groupName: group.GroupName, members: mappedMembers };
      });

      setPublishedGroups(groupsWithMembers);
    } catch (error) {
      console.error("Error fetching published groups:", error);
      setPublishedGroups([]);
    }
  };
  useEffect(() => {
    fetchGroupsAndMembers();
  }, [selectedWorkshopId, AssessmentID, workshops, allUsers]);
}
export default GroupingFetch;
