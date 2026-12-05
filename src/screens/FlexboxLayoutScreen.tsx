/**
 * Task 2 — Flexbox layout challenge.
 *
 * Header (fixed height) / scrollable body (flex: 1) / fixed footer, laid out
 * with Flexbox only: no position: 'absolute', no hardcoded screen heights,
 * no Dimensions API.
 *
 *   ┌──────────────── root: flex 1, column ───────────────┐
 *   │ header   flexShrink 0, row, space-between            │
 *   ├──────────────────────────────────────────────────────┤
 *   │ body     flex 1  (ScrollView takes all spare space)  │
 *   │   stat row: row, gap, each tile flex 1               │
 *   │   grid:     row + flexWrap, tiles flexBasis 48%      │
 *   │   list rows: row, avatar | text flex 1 | badge       │
 *   ├──────────────────────────────────────────────────────┤
 *   │ footer   flexShrink 0, row, space-around             │
 *   └──────────────────────────────────────────────────────┘
 *
 * Adjust the labels/colours to match your own Midsemester screenshot; the
 * structure is what the task checks.
 */
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, radii, spacing, typography } from '../theme';

const STATS = [
  { label: 'Courses', value: '6' },
  { label: 'CGPA', value: '4.21' },
  { label: 'Credits', value: '18' },
];

const GRID = ['Timetable', 'Results', 'Assignments', 'Library', 'Payments', 'Profile'];

const ACTIVITY = Array.from({ length: 12 }, (_, i) => ({
  id: i,
  title: `Midsemester update ${i + 1}`,
  meta: `${i + 1}h ago`,
}));

const TABS = ['Home', 'Search', 'Alerts', 'Me'];

export default function FlexboxLayoutScreen() {
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.root}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <View style={styles.logo} />
          <Text style={styles.headerTitle}>Dashboard</Text>
        </View>
        <View style={styles.headerAvatar} />
      </View>

      {/* Scrollable body */}
      <ScrollView style={styles.body} contentContainerStyle={styles.bodyContent}>
        <View style={styles.statRow}>
          {STATS.map((s) => (
            <View key={s.label} style={styles.statTile}>
              <Text style={styles.statValue}>{s.value}</Text>
              <Text style={styles.statLabel}>{s.label}</Text>
            </View>
          ))}
        </View>

        <Text style={styles.sectionTitle}>Quick links</Text>
        <View style={styles.grid}>
          {GRID.map((g) => (
            <View key={g} style={styles.gridTile}>
              <View style={styles.gridIcon} />
              <Text style={styles.gridLabel}>{g}</Text>
            </View>
          ))}
        </View>

        <Text style={styles.sectionTitle}>Recent activity</Text>
        {ACTIVITY.map((a) => (
          <View key={a.id} style={styles.row}>
            <View style={styles.rowDot} />
            <View style={styles.rowText}>
              <Text style={styles.rowTitle}>{a.title}</Text>
              <Text style={styles.rowMeta}>{a.meta}</Text>
            </View>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>New</Text>
            </View>
          </View>
        ))}
      </ScrollView>

      {/* Fixed footer */}
      <View style={[styles.footer, { paddingBottom: Math.max(insets.bottom, spacing.sm) }]}>
        {TABS.map((t, i) => (
          <View key={t} style={styles.tab}>
            <View style={[styles.tabIcon, i === 0 && styles.tabIconActive]} />
            <Text style={[styles.tabLabel, i === 0 && styles.tabLabelActive]}>{t}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, flexDirection: 'column', backgroundColor: colors.background },

  header: {
    flexShrink: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    backgroundColor: colors.primary,
  },
  headerLeft: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  logo: { width: 28, height: 28, borderRadius: radii.sm, backgroundColor: colors.onPrimary },
  headerTitle: { ...typography.subheading, color: colors.textInverse },
  headerAvatar: { width: 32, height: 32, borderRadius: radii.pill, backgroundColor: colors.primarySoft },

  body: { flex: 1 },
  bodyContent: { padding: spacing.lg, gap: spacing.md },

  statRow: { flexDirection: 'row', gap: spacing.sm },
  statTile: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: spacing.lg,
    borderRadius: radii.lg,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  statValue: typography.heading,
  statLabel: typography.caption,

  sectionTitle: { ...typography.subheading, marginTop: spacing.sm },

  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: spacing.sm },
  gridTile: {
    flexBasis: '48%',
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    padding: spacing.md,
    borderRadius: radii.md,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  gridIcon: { width: 24, height: 24, borderRadius: radii.sm, backgroundColor: colors.primarySoft },
  gridLabel: typography.body,

  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.md,
    borderRadius: radii.md,
    backgroundColor: colors.surface,
  },
  rowDot: { width: 10, height: 10, borderRadius: radii.pill, backgroundColor: colors.primary },
  rowText: { flex: 1 },
  rowTitle: typography.body,
  rowMeta: typography.caption,
  badge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xxs,
    borderRadius: radii.pill,
    backgroundColor: colors.primarySoft,
  },
  badgeText: { ...typography.caption, color: colors.primary },

  footer: {
    flexShrink: 0,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingTop: spacing.sm,
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  tab: { alignItems: 'center', gap: spacing.xs, flex: 1 },
  tabIcon: { width: 22, height: 22, borderRadius: radii.sm, backgroundColor: colors.border },
  tabIconActive: { backgroundColor: colors.primary },
  tabLabel: { ...typography.caption, fontSize: 12 },
  tabLabelActive: { color: colors.primary, fontWeight: '600' },
});
