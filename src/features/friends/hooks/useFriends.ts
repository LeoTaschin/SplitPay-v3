import { useEffect } from 'react';
import { useFriendsStore } from '../store/friends.store';
import { listFriends } from '../api/friends.api';

export function useFriends() {
  const items = useFriendsStore((s) => s.items);
  const set = useFriendsStore((s) => s.set);

  useEffect(() => {
    listFriends()
      .then(set)
      .catch(() => set([]));
  }, [set]);

  return { items };
}
