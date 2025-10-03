import { Friend } from '../models/friend';

export async function listFriends(): Promise<Friend[]> {
  // TODO: integrar Firestore
  return [];
}

export async function inviteFriend(email: string): Promise<{ ok: boolean }> {
  return { ok: true };
}
