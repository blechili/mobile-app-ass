/**
 * BEFORE refactor (Task 4): hardcoded colours, sizes and an iOS-only shadow.
 * Kept for comparison only; the app uses ../Card.tsx.
 */
import { ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';

type Props = { title: string; subtitle?: string; children?: ReactNode };

export default function CardBefore({ title, subtitle, children }: Props) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{title}</Text>
      {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    marginVertical: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
  },
  title: { fontSize: 18, fontWeight: '600', color: '#111827' },
  subtitle: { fontSize: 14, color: '#6B7280', marginTop: 4 },
});
