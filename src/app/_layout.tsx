import { DarkTheme, DefaultTheme, ThemeProvider } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useColorScheme } from 'react-native';

import AppTabs from '@/components/app-tabs';
import { I18nProvider } from '@/i18n';

export default function RootLayout() {
  const colorScheme = useColorScheme();
  return (
    <I18nProvider>
      <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
        <StatusBar style="auto" />
        <AppTabs />
      </ThemeProvider>
    </I18nProvider>
  );
}
