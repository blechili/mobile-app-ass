/**
 * Task 3 — Platform styling.
 *
 * iOS draws shadows from shadowColor / shadowOffset / shadowOpacity / shadowRadius.
 * Android ignores those (except shadowColor on API 28+) and uses `elevation`.
 * The Card component picks the right set with Platform.select via theme.elevation().
 *
 * Verify by running the same screen on an iOS simulator and an Android emulator.
 */
import { Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import Card from '../components/Card';
import { colors, elevation, spacing, typography } from '../theme';

const LEVELS = ['none', 'low', 'medium', 'high'] as const;

export default function PlatformCardScreen() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.banner}>
        <Text style={styles.bannerText}>
          Running on: {Platform.OS === 'ios' ? 'iOS' : Platform.OS === 'android' ? 'Android' : Platform.OS}{' '}
          {String(Platform.Version)}
        </Text>
      </View>

      {LEVELS.map((level) => (
        <Card
          key={level}
          level={level}
          title={`Elevation: ${level}`}
          subtitle={Platform.OS === 'ios' ? 'iOS shadow* props' : Platform.OS === 'android' ? 'Android elevation' : 'Web box-shadow'}
        >
          <Text style={styles.code}>{JSON.stringify(elevation(level))}</Text>
        </Card>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.lg, gap: spacing.sm },
  banner: { padding: spacing.md, backgroundColor: colors.primarySoft, borderRadius: 8, marginBottom: spacing.sm },
  bannerText: { ...typography.body, color: colors.primary, fontWeight: '600' },
  code: { ...typography.caption, fontFamily: Platform.select({ ios: 'Menlo', android: 'monospace', default: 'monospace' }) },
});
