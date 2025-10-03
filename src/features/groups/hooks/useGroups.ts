import { useEffect } from 'react';
import { useGroupsStore } from '../store/groups.store';
import { listGroups } from '../api/groups.api';

export function useGroups() {
  const items = useGroupsStore((s) => s.items);
  const set = useGroupsStore((s) => s.set);

  useEffect(() => {
    listGroups()
      .then(set)
      .catch(() => set([]));
  }, [set]);

  return { items };
}
