/**
 * Task 3 — Platform styling.
 *
 * iOS draws shadows from shadowColor / shadowOffset / shadowOpacity / shadowRadius.
 * Android ignores those props and uses `elevation` instead.
 * The Card component picks the right set with Platform.select via theme.elevation().
 *
 * Verify by running this screen on an iOS simulator/iPhone and an Android
 * emulator/phone and comparing screenshots.
 */
import { Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import Card from '../components/Card';
import CardBefore from '../components/before/CardBefore';
import { colors, elevation, radii, spacing, typography } from '../theme';

const LEVELS = ['none', 'low', 'medium', 'high'] as const;
type Level = (typeof LEVELS)[number];

const platformName =
  Platform.OS === 'ios' ? 'iOS' : Platform.OS === 'android' ? 'Android' : Platform.OS === 'web' ? 'Web' : Platform.OS;

/** One short, human-readable line describing the style actually applied. */
function describe(level: Level): string {
  const s = elevation(level) as Record<string, unknown>;
  if (Platform.OS === 'android') return `elevation: ${s.elevation ?? 0}`;
  if (Platform.OS === 'ios') {
    if (!s.shadowRadius) return 'no shadow';
    const offset = s.shadowOffset as { height: number };
    return `radius ${s.shadowRadius} · opacity ${s.shadowOpacity} · y ${offset.height}`;
  }
  return s.boxShadow ? 'CSS box-shadow' : 'no shadow';
}

export default function PlatformCardScreen() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.banner}>
        <Text style={styles.bannerLabel}>Running on</Text>
        <Text style={styles.bannerValue}>
          {platformName} {String(Platform.Version)}
        </Text>
        <Text style={styles.bannerHint}>
          {Platform.OS === 'ios'
            ? 'Cards use iOS shadow props (shadowColor, shadowOffset, shadowOpacity, shadowRadius).'
            : Platform.OS === 'android'
              ? 'Cards use Android elevation. The iOS shadow props are ignored here.'
              : 'Cards fall back to CSS box-shadow.'}
        </Text>
      </View>

      <Text style={styles.heading}>Before vs after</Text>
      <Text style={styles.caption}>
        The old card only had iOS shadow props, so on Android it looks flat. The new card picks the right
        style for each platform.
      </Text>
      <View style={styles.row}>
        <View style={styles.col}>
          <Text style={styles.tag}>Before</Text>
          <CardBefore title="Old card" subtitle="iOS shadow only" />
        </View>
        <View style={styles.col}>
          <Text style={styles.tag}>After</Text>
          <Card title="New card" subtitle="Platform.select" level="medium" />
        </View>
      </View>

      <Text style={styles.heading}>Elevation levels</Text>
      <Text style={styles.caption}>The same Card component at each level from theme.elevation().</Text>
      <View style={styles.grid}>
        {LEVELS.map((level) => (
          <Card key={level} level={level} title={level[0].toUpperCase() + level.slice(1)} style={styles.gridCard}>
            <Text style={styles.detail}>{describe(level)}</Text>
          </Card>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.lg, paddingBottom: spacing.xxxl },

  banner: {
    padding: spacing.lg,
    backgroundColor: colors.primarySoft,
    borderRadius: radii.lg,
    marginBottom: spacing.md,
  },
  bannerLabel: { ...typography.caption, color: colors.primary },
  bannerValue: { ...typography.heading, color: colors.primary },
  bannerHint: { ...typography.caption, marginTop: spacing.xs },

  heading: { ...typography.subheading, marginTop: spacing.xl },
  caption: { ...typography.caption, marginTop: spacing.xs, marginBottom: spacing.md },
  tag: { ...typography.caption, fontWeight: '600', marginBottom: spacing.xs },

  row: { flexDirection: 'row', gap: spacing.lg },
  col: { flex: 1 },

  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: spacing.lg },
  gridCard: { flexBasis: '47%', marginVertical: 0, minHeight: 96 },
  detail: { ...typography.caption, fontSize: 12 },
});
