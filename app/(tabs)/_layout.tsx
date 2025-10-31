import { Tabs } from 'expo-router';
import { Text } from 'react-native';

export default function TabsLayout() {
  return (
    <Tabs screenOptions={{ headerShown: false }}>
      <Tabs.Screen
        name="today"
        options={{ title: 'Today', tabBarIcon: () => <Text>📅</Text> }}
      />
      <Tabs.Screen
        name="tomorrow"
        options={{ title: 'Tomorrow', tabBarIcon: () => <Text>⏭️</Text> }}
      />
    </Tabs>
  );
}
