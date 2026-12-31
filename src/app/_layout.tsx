import { DarkTheme,ThemeProvider, Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';

import { AnimatedSplashOverlay } from '@/components/animated-icon';

SplashScreen.preventAutoHideAsync();

export default function TabLayout() {
  return (
    <ThemeProvider value={DarkTheme}>
      <AnimatedSplashOverlay />
      <Stack>
        <Stack.Screen
        name="index"
        options={{headerShown:false}}
        />
      </Stack>
    </ThemeProvider>
  );
}
