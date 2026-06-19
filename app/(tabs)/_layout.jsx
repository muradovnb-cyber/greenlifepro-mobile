import { Tabs } from 'expo-router';
import { Text } from 'react-native';
import { COLORS } from '../../constants/theme';

const icon = emoji => ({ focused }) => (
  <Text style={{ fontSize: 22, opacity: focused ? 1 : 0.5 }}>{emoji}</Text>
);

export default function TabsLayout() {
  return (
    <Tabs screenOptions={{
      headerShown: false,
      tabBarStyle: {
        backgroundColor: '#0a1a0f',
        borderTopColor: '#1a3a22',
        borderTopWidth: 1,
        height: 70,
        paddingBottom: 10,
      },
      tabBarActiveTintColor: COLORS.green4,
      tabBarInactiveTintColor: COLORS.gray,
      tabBarLabelStyle: { fontSize: 11, fontWeight: '600' },
    }}>
      <Tabs.Screen name="home" options={{ title: 'Главная', tabBarIcon: icon('🏠') }} />
      <Tabs.Screen name="plants" options={{ title: 'Растения', tabBarIcon: icon('🌿') }} />
      <Tabs.Screen name="schedule" options={{ title: 'Расписание', tabBarIcon: icon('📅') }} />
      <Tabs.Screen name="profile" options={{ title: 'Профиль', tabBarIcon: icon('👤') }} />
    </Tabs>
  );
}
