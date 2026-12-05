/**
 * ListItem — refactored to consume theme.ts (Task 4).
 * Compare with ./before/ListItemBefore.tsx. Also used by the list
 * performance screen (Task 1). Wrapped in memo so FlatList can skip
 * re-rendering rows whose props have not changed.
 */
import { memo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, radii, spacing, typography } from '../theme';

type Props = { index: number; title: string; subtitle: string };

export const LIST_ITEM_HEIGHT = 72;

function ListItem({ index, title, subtitle }: Props) {
  return (
    <View style={styles.row}>
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>{index + 1}</Text>
      </View>
      <View style={styles.textWrap}>
        <Text style={styles.title} numberOfLines={1}>{title}</Text>
        <Text style={styles.subtitle} numberOfLines={1}>{subtitle}</Text>
      </View>
    </View>
  );
}

export default memo(ListItem);

const styles = StyleSheet.create({
  row: {
    height: LIST_ITEM_HEIGHT,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    backgroundColor: colors.surface,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: radii.pill,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  avatarText: { ...typography.caption, color: colors.primary },
  textWrap: { flex: 1 },
  title: typography.body,
  subtitle: typography.caption,
});
