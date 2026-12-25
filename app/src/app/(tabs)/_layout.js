import { Tabs } from 'expo-router';
import { Text } from 'react-native';
import { useAppState } from '../../../state/AppState';

const icons = {
  index: '⌕',
  likes: '♡',
  chats: '◌',
  profile: '◉',
};

export default function TabLayout() {
  const { ageConfirmed } = useAppState();

  return (
    <Tabs
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: '#B86F5D',
        tabBarInactiveTintColor: '#9B9A93',
        tabBarStyle: [
          styles.tabBar,
          !ageConfirmed && styles.hiddenTabBar,
        ],
        tabBarLabelStyle: styles.tabLabel,
        tabBarIcon: ({ focused, color }) => (
          <Text style={[styles.tabIcon, focused && styles.tabIconFocused, { color }]}>
            {icons[route.name]}
          </Text>
        ),
      })}
    >
      <Tabs.Screen name="index" options={{ title: 'Discover' }} />
      <Tabs.Screen name="likes" options={{ title: 'Likes' }} />
      <Tabs.Screen name="chats" options={{ title: 'Chats' }} />
      <Tabs.Screen name="profile" options={{ title: 'Profile' }} />
    </Tabs>
  );
}

const styles = {
  tabBar: {
    minHeight: 61,
    backgroundColor: '#FCFBF9',
    borderTopColor: '#F0ECE6',
    paddingTop: 4,
  },
  hiddenTabBar: { display: 'none' },
  tabLabel: { fontSize: 8, fontWeight: '600', marginBottom: 5 },
  tabIcon: { fontSize: 21, lineHeight: 24 },
  tabIconFocused: { color: '#D77D65' },
};
