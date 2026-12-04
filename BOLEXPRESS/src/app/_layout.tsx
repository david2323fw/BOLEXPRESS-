import { DefaultTheme, Stack, ThemeProvider, type Theme } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';

import { AnimatedSplashOverlay } from '@/components/animated-icon';
import { FeedbackHost } from '@/components/feedback';
import { Palette } from '@/constants/theme';
import { AppDataProvider, useAppData } from '@/features/app-data/app-data-provider';

SplashScreen.preventAutoHideAsync();

/**
 * BOLEXPRESS usa siempre el tema claro de la marca. Seguir el modo oscuro del
 * sistema hacía que en web el HTML del servidor (claro) no coincidiera con el
 * del navegador (oscuro) y React mostraba un error de hidratación.
 */
const APP_THEME: Theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: Palette.primary,
    background: Palette.white,
    card: Palette.white,
  },
};

export default function RootLayout() {
  return (
    <ThemeProvider value={APP_THEME}>
      <AppDataProvider>
        <AnimatedSplashOverlay />
        <RootNavigator />
        <FeedbackHost />
      </AppDataProvider>
    </ThemeProvider>
  );
}

/**
 * Sin sesión sólo se ven la bienvenida y el acceso; con sesión, las pestañas.
 * Al iniciar o cerrar sesión el router redirige solo a la pantalla permitida.
 */
function RootNavigator() {
  const { user } = useAppData();
  const signedIn = user !== null;

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Protected guard={signedIn}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen
          name="provincial"
          options={{
            headerShown: true,
            title: 'Envío provincial',
            headerTintColor: Palette.primary,
            headerBackTitle: 'Volver',
          }}
        />
      </Stack.Protected>

      <Stack.Protected guard={!signedIn}>
        <Stack.Screen name="bienvenida" />
        <Stack.Screen name="acceso" />
      </Stack.Protected>
    </Stack>
  );
}
