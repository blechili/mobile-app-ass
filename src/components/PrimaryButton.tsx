/**
 * PrimaryButton — refactored to consume theme.ts (Task 4).
 * Compare with ./before/PrimaryButtonBefore.tsx.
 */
import { Pressable, StyleSheet, Text } from 'react-native';
import { colors, radii, spacing, typography } from '../theme';

type Props = { label: string; onPress?: () => void; disabled?: boolean };

export default function PrimaryButton({ label, onPress, disabled }: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        pressed && styles.pressed,
        disabled && styles.disabled,
      ]}
    >
      <Text style={styles.label}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: colors.primary,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xl,
    borderRadius: radii.md,
    alignItems: 'center',
  },
  pressed: { backgroundColor: colors.primaryPressed },
  disabled: { backgroundColor: colors.textMuted },
  label: typography.label,
});
