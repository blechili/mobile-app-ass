/**
 * BEFORE refactor (Task 4): hardcoded values.
 * Kept for comparison only; the app uses ../PrimaryButton.tsx.
 */
import { Pressable, StyleSheet, Text } from 'react-native';

type Props = { label: string; onPress?: () => void };

export default function PrimaryButtonBefore({ label, onPress }: Props) {
  return (
    <Pressable onPress={onPress} style={styles.button}>
      <Text style={styles.label}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#2563EB',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    alignItems: 'center',
  },
  label: { color: '#fff', fontSize: 16, fontWeight: '600' },
});
