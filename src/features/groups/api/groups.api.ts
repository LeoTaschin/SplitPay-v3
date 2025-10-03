import { Group } from '../models/group';

export async function listGroups(): Promise<Group[]> {
  // TODO: integrar Firestore
  return [];
}

export async function createGroup(
  data: Omit<Group, 'id' | 'createdAt' | 'updatedAt'>,
): Promise<Group> {
  // TODO: implementar criação
  throw new Error('Not implemented');
}

export async function joinGroup(groupId: string): Promise<{ ok: boolean }> {
  return { ok: true };
}
