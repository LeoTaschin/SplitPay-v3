import { useEffect } from 'react';
import { useProfileStore } from '../store/profile.store';
import { getProfile } from '../api/profile.api';

export function useProfile() {
  const profile = useProfileStore((s) => s.profile);
  const setProfile = useProfileStore((s) => s.setProfile);

  useEffect(() => {
    getProfile()
      .then(setProfile)
      .catch(() => setProfile(null));
  }, [setProfile]);

  return { profile };
}
