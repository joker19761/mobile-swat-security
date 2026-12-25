import { Stack } from 'expo-router';
import { AppStateProvider } from '../../state/AppState';

export default function RootLayout() {
  return (
    <AppStateProvider>
      <Stack screenOptions={{ headerShown: false }} />
    </AppStateProvider>
  );
}
