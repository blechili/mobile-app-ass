/**
 * Card — refactored to consume theme.ts (Task 4) and uses platform-specific
 * shadow/elevation (Task 3). Compare with ./before/CardBefore.tsx.
 */
import { ReactNode } from 'react';
import { StyleProp, StyleSheet, Text, View, ViewStyle } from 'react-native';
import { colors, elevation, radii, spacing, typography } from '../theme';

type Props = {
  title: string;
  subtitle?: string;
  children?: ReactNode;
  level?: 'none' | 'low' | 'medium' | 'high';
  style?: StyleProp<ViewStyle>;
};

export default function Card({ title, subtitle, children, level = 'medium', style }: Props) {
  return (
    <View style={[styles.card, elevation(level), style]}>
      <Text style={styles.title}>{title}</Text>
      {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
      {children ? <View style={styles.body}>{children}</View> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radii.lg,
    padding: spacing.lg,
    marginVertical: spacing.sm,
  },
  title: typography.subheading,
  subtitle: { ...typography.caption, marginTop: spacing.xs },
  body: { marginTop: spacing.md },
});
