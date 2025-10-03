import { UserProfile } from '../models/user';

export async function getProfile(): Promise<UserProfile | null> {
  // TODO: integrar Firestore
  return null;
}

export async function updateProfile(data: Partial<UserProfile>): Promise<UserProfile> {
  // TODO: implementar atualização
  throw new Error('Not implemented');
}

export async function uploadAvatar(file: any): Promise<{ url: string }> {
  // TODO: implementar upload
  throw new Error('Not implemented');
}
