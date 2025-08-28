// handlers.js

export function dropHandler({
  groups,
  allUsers,
  setProposalGroups,
  setGroups,
}) {
  const handleDrop = (
    id,
    sourceContainerId,
    destinationContainerId,
    dataStudents = []
  ) => {
    if (sourceContainerId === destinationContainerId) return;

    if (
      destinationContainerId !== "available" &&
      groups[destinationContainerId] &&
      groups[destinationContainerId].length >= 5
    ) {
      alert("A group cannot have more than 5 students.");
      return;
    }

    let studentsToMove = [];

    if (sourceContainerId === "available") {
      const student = allUsers.find((s) => s.UserID.toString() === id);
      if (!student) return;
      studentsToMove = [student];
    } else if (sourceContainerId === "proposalGroups") {
      if (!dataStudents.length) return;
      studentsToMove = dataStudents
        .map((sId) => allUsers.find((s) => s.UserID.toString() === sId))
        .filter(Boolean);

      setProposalGroups((prev) =>
        prev
          .map((group) =>
            group.filter((sId) => !dataStudents.includes(sId.toString()))
          )
          .filter((group) => group.length > 0)
      );
    } else if (groups[sourceContainerId]) {
      if (dataStudents.length) {
        studentsToMove = groups[sourceContainerId].filter((s) =>
          dataStudents.includes(s.UserID.toString())
        );
      } else {
        const student = groups[sourceContainerId].find(
          (s) => s.UserID.toString() === id
        );
        if (!student) return;
        studentsToMove = [student];
      }

      setGroups((prev) => ({
        ...prev,
        [sourceContainerId]: prev[sourceContainerId].filter(
          (s) => !studentsToMove.includes(s)
        ),
      }));
    }

    if (destinationContainerId !== "available") {
      setGroups((prev) => ({
        ...prev,
        [destinationContainerId]: [
          ...(prev[destinationContainerId] || []),
          ...studentsToMove,
        ],
      }));
    }
  };

  return { handleDrop };
}

export function publishGroupsHandler({
  isPublishing,
  setIsPublishing,
  groups,
  workshops,
  selectedWorkshopId,
  AssessmentID,
  moduleMembers,
  API,
  assessmentName,
  fetchGroupsAndMembers,
  setGroups,
  isLoading,
}) {
  const handlePublishGroups = async () => {
    if (isPublishing) return;
    setIsPublishing(true);

    const incompleteGroups = Object.values(groups).filter(
      (members) => members.length < 5
    );
    if (incompleteGroups.length > 0) {
      alert("All groups must have exactly 5 students before publishing.");
      setIsPublishing(false);
      return;
    }

    const selectedWorkshop = workshops.find(
      (w) => String(w.id) === String(selectedWorkshopId)
    );
    const workshopCode = selectedWorkshop?.name || selectedWorkshopId;

    const assessmentId = Number(AssessmentID) || null;
    const moduleID = moduleMembers.length
      ? moduleMembers[0].ModulememberModuleID
      : null;
    const moduleName = moduleMembers.length
      ? moduleMembers[0].ModulememberModuleName
      : "";

    const groupKeys = Object.keys(groups);
    const created = [];

    const existingGroupsRes = await API.get(
      `/groups?AssessmentID=${AssessmentID}`
    );
    const existingGroups = existingGroupsRes.isSuccess
      ? existingGroupsRes.result
      : [];

    let allGroups = [...existingGroups];

    for (let key of groupKeys) {
      const members = groups[key] || [];
      if (!members.length) continue;

      const usedNumbers = allGroups
        .filter(
          (g) =>
            g.GroupAssessmentID === assessmentId &&
            g.GroupName.includes(workshopCode)
        )
        .map((g) => {
          const match = g.GroupName.match(new RegExp(`${workshopCode}(\\d+)$`));
          return match ? parseInt(match[1], 10) : 0;
        })
        .filter((n) => n > 0);

      const nextNumber = usedNumbers.length ? Math.max(...usedNumbers) + 1 : 1;
      const groupName = `${workshopCode}${nextNumber}`;

      const groupPayload = {
        GroupName: groupName,
        GroupAssessmentID: assessmentId,
        GroupAssessmentName: assessmentName,
        GroupModuleID: moduleID,
        GroupModuleName: moduleName,
      };

      const groupRes = await API.post("/groups", groupPayload);
      const createdGroupId = groupRes?.result?.[0]?.GroupID || null;

      if (createdGroupId) {
        created.push({ key, groupId: createdGroupId, members, groupName });

        allGroups.push({
          GroupID: createdGroupId,
          GroupName: groupName,
          GroupAssessmentID: assessmentId,
        });
      }
    }

    for (const g of created) {
      const { groupId, members, groupName } = g;
      if (!members.length) continue;

      await Promise.all(
        members.map((student) =>
          API.post("/groupmembers", {
            GroupmemberGroupID: groupId,
            GroupmemberUserID: student.UserID,
            GroupmemberGroupName: groupName,
            GroupmemberUserName: `${student.UserFirstname || ""} ${
              student.UserLastname || ""
            }`.trim(),
          })
        )
      );
    }

    setGroups({});
    setIsPublishing(false);
    alert(`Successfully published ${created.length} groups.`);

    await fetchGroupsAndMembers();
  };

  return { handlePublishGroups };
}

export function addNewGroupHandler({ setGroups }) {
  const handleAddNewGroup = () => {
    const newGroupName = `group${Date.now()}`;
    setGroups((prev) => ({ ...prev, [newGroupName]: [] }));
  };

  return { handleAddNewGroup };
}

export function disbandGroupHandler({ setGroups }) {
  const handleDisbandGroup = (groupKey) => {
    setGroups((prev) => {
      const { [groupKey]: _, ...rest } = prev;
      return rest;
    });
  };

  return { handleDisbandGroup };
}
