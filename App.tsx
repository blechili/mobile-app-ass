import { useEffect, useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { BackHandler, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import Card from './src/components/Card';
import ListPerformanceScreen from './src/screens/ListPerformanceScreen';
import FlexboxLayoutScreen from './src/screens/FlexboxLayoutScreen';
import PlatformCardScreen from './src/screens/PlatformCardScreen';
import ThemeDemoScreen from './src/screens/ThemeDemoScreen';
import { colors, midsemColors, spacing, typography } from './src/theme';

const SCREENS = [
  { key: 'list', title: '1. List performance', subtitle: 'ScrollView vs FlatList, 1,000 items', Component: ListPerformanceScreen },
  { key: 'flex', title: '2. Flexbox layout', subtitle: 'Header, scrollable body, fixed footer', Component: FlexboxLayoutScreen },
  { key: 'platform', title: '3. Platform styling', subtitle: 'iOS shadow vs Android elevation', Component: PlatformCardScreen },
  { key: 'theme', title: '4. Design tokens', subtitle: 'theme.ts + 3 refactored components', Component: ThemeDemoScreen },
] as const;

type ScreenKey = (typeof SCREENS)[number]['key'];

export default function App() {
  const [current, setCurrent] = useState<ScreenKey | null>(null);
  const screen = SCREENS.find((s) => s.key === current);
  // The Midsemester design is dark, so the top bar goes dark on that screen.
  const dark = current === 'flex';

  // Android hardware back returns to the menu.
  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      if (current) {
        setCurrent(null);
        return true;
      }
      return false;
    });
    return () => sub.remove();
  }, [current]);

  return (
    <SafeAreaProvider>
      <SafeAreaView style={[styles.safe, dark && { backgroundColor: midsemColors.background }]} edges={['top', 'left', 'right']}>
        <StatusBar style={dark ? 'light' : 'dark'} />
        <View style={[styles.nav, dark && styles.navDark]}>
          {screen ? (
            <Pressable onPress={() => setCurrent(null)} hitSlop={12}>
              <Text style={[styles.back, dark && { color: midsemColors.text }]}>‹ Back</Text>
            </Pressable>
          ) : null}
          <Text style={[styles.navTitle, dark && { color: midsemColors.text }]} numberOfLines={1}>
            {screen ? screen.title : 'Mobile App Assignment'}
          </Text>
        </View>

        {screen ? (
          <screen.Component />
        ) : (
          <View style={styles.menu}>
            {SCREENS.map((s) => (
              <Pressable key={s.key} onPress={() => setCurrent(s.key)}>
                <Card title={s.title} subtitle={s.subtitle} level="low" />
              </Pressable>
            ))}
          </View>
        )}
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  nav: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
    backgroundColor: colors.surface,
  },
  navDark: { backgroundColor: midsemColors.background, borderBottomColor: midsemColors.card },
  back: { ...typography.body, color: colors.primary },
  navTitle: { ...typography.subheading, flex: 1 },
  menu: { padding: spacing.lg },
});
