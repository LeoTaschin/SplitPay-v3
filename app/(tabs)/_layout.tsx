import { Tabs } from 'expo-router';

export default function TabsLayout() {
  return (
    <Tabs screenOptions={{ headerShown: false }}>{/* futuramente: home, groups, profile */}</Tabs>
  );
}
