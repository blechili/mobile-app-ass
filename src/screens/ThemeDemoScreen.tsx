/**
 * Task 4 — Design tokens. Shows the three refactored components side by side
 * with their pre-refactor versions. They should look identical: the refactor
 * changes where values come from, not how the UI looks.
 */
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import Card from '../components/Card';
import PrimaryButton from '../components/PrimaryButton';
import ListItem from '../components/ListItem';
import CardBefore from '../components/before/CardBefore';
import PrimaryButtonBefore from '../components/before/PrimaryButtonBefore';
import ListItemBefore from '../components/before/ListItemBefore';
import { colors, radii, spacing, typography } from '../theme';

const SWATCHES = ['primary', 'surface', 'background', 'textPrimary', 'textSecondary', 'success', 'warning', 'danger'] as const;

export default function ThemeDemoScreen() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.h}>Colour tokens</Text>
      <View style={styles.swatches}>
        {SWATCHES.map((k) => (
          <View key={k} style={styles.swatch}>
            <View style={[styles.swatchColor, { backgroundColor: colors[k] }]} />
            <Text style={styles.swatchLabel}>{k}</Text>
          </View>
        ))}
      </View>

      <Text style={styles.h}>Card</Text>
      <Text style={styles.tag}>Before (hardcoded)</Text>
      <CardBefore title="Hardcoded card" subtitle="#fff, 12, 16, '#111827'…" />
      <Text style={styles.tag}>After (theme.ts)</Text>
      <Card title="Themed card" subtitle="colors.surface, radii.lg, spacing.lg…" />

      <Text style={styles.h}>PrimaryButton</Text>
      <Text style={styles.tag}>Before</Text>
      <PrimaryButtonBefore label="Hardcoded button" />
      <Text style={styles.tag}>After</Text>
      <PrimaryButton label="Themed button" />

      <Text style={styles.h}>ListItem</Text>
      <Text style={styles.tag}>Before</Text>
      <ListItemBefore index={0} title="Hardcoded row" subtitle="fontSize: 16, color: '#111827'" />
      <Text style={styles.tag}>After</Text>
      <ListItem index={0} title="Themed row" subtitle="typography.body / typography.caption" />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.lg, gap: spacing.sm, paddingBottom: spacing.xxxl },
  h: { ...typography.heading, marginTop: spacing.lg },
  tag: { ...typography.caption, marginTop: spacing.xs },
  swatches: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  swatch: { alignItems: 'center', width: 76 },
  swatchColor: { width: 48, height: 48, borderRadius: radii.md, borderWidth: 1, borderColor: colors.border },
  swatchLabel: { ...typography.caption, fontSize: 11, textAlign: 'center' },
});
