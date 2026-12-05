/**
 * BEFORE refactor (Task 4): hardcoded values.
 * Kept for comparison only; the app uses ../ListItem.tsx.
 */
import { StyleSheet, Text, View } from 'react-native';

type Props = { index: number; title: string; subtitle: string };

export default function ListItemBefore({ index, title, subtitle }: Props) {
  return (
    <View style={styles.row}>
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>{index + 1}</Text>
      </View>
      <View style={{ flex: 1 }}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.subtitle}>{subtitle}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    height: 72,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#EFF6FF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  avatarText: { fontSize: 14, color: '#2563EB' },
  title: { fontSize: 16, color: '#111827' },
  subtitle: { fontSize: 14, color: '#6B7280' },
});
