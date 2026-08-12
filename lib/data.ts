export type Group = {
  id: number;
  name: string;
  subject: string;
  memberCount: number;
};

const groups: Group[] = [];

export async function getGroups(): Promise<Group[]> {
  return groups;
}

export async function createGroup(data: {
  name: string;
  subject: string;
  memberCount?: number;
}): Promise<Group> {
  const newGroup: Group = {
    id: groups.length + 1,
    name: data.name,
    subject: data.subject,
    memberCount: data.memberCount ?? 1,
  };

  groups.push(newGroup);

  return newGroup;
}