/**
 * Task 1 — List performance: 1,000 items in ScrollView vs FlatList.
 *
 * ScrollView renders ALL 1,000 rows up front.
 * FlatList virtualises: it renders only the rows near the viewport.
 *
 * How to compare:
 *  - Open the dev menu (Ctrl+M / Cmd+M on Android emulator, Cmd+D on iOS
 *    simulator, or shake a device) → "Show Performance Monitor".
 *  - Switch mode, wait for the mount time to show, then fling-scroll top→bottom
 *    a few times and note the UI and JS FPS (and the min shown in the corner).
 */
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { FlatList, ListRenderItem, ScrollView, StyleSheet, Text, View, Pressable } from 'react-native';
import ListItem, { LIST_ITEM_HEIGHT } from '../components/ListItem';
import FpsMeter from '../components/FpsMeter';
import { colors, radii, spacing, typography } from '../theme';

type Item = { id: string; title: string; subtitle: string };
type Mode = 'scrollview' | 'flatlist';

const ITEM_COUNT = 1000;

function makeItems(): Item[] {
  return Array.from({ length: ITEM_COUNT }, (_, i) => ({
    id: String(i),
    title: `Item #${i + 1}`,
    subtitle: `Generated row ${i + 1} of ${ITEM_COUNT}`,
  }));
}

export default function ListPerformanceScreen() {
  const data = useMemo(() => makeItems(), []);
  const [mode, setMode] = useState<Mode>('flatlist');
  const [mountMs, setMountMs] = useState<number | null>(null);
  // Lazy initialiser runs once, before the first list render, so the
  // initial mount time includes rendering all the rows.
  const [firstRenderAt] = useState(() => Date.now());
  const startRef = useRef<number | null>(null);

  // Event handler (runs on press, not during render).
  const switchTo = useCallback(
    (next: Mode) => {
      if (next === mode) return;
      setMountMs(null);
      startRef.current = Date.now();
      setMode(next);
    },
    [mode],
  );

  // Time from pressing the toggle until the list has laid out.
  const onListLayout = useCallback(() => {
    setMountMs((prev) => prev ?? Date.now() - (startRef.current ?? firstRenderAt));
  }, [firstRenderAt]);

  useEffect(() => {
    console.log(`[perf] ${mode} mounted in ${mountMs ?? '?'} ms`);
  }, [mode, mountMs]);

  const renderItem: ListRenderItem<Item> = useCallback(
    ({ item, index }) => <ListItem index={index} title={item.title} subtitle={item.subtitle} />,
    [],
  );

  const getItemLayout = useCallback(
    (_: ArrayLike<Item> | null | undefined, index: number) => ({
      length: LIST_ITEM_HEIGHT,
      offset: LIST_ITEM_HEIGHT * index,
      index,
    }),
    [],
  );

  return (
    <View style={styles.container}>
      <View style={styles.toolbar}>
        <View style={styles.segment}>
          {(['scrollview', 'flatlist'] as Mode[]).map((m) => (
            <Pressable
              key={m}
              onPress={() => switchTo(m)}
              style={[styles.segmentBtn, mode === m && styles.segmentBtnActive]}
            >
              <Text style={[styles.segmentText, mode === m && styles.segmentTextActive]}>
                {m === 'scrollview' ? 'ScrollView' : 'FlatList'}
              </Text>
            </Pressable>
          ))}
        </View>
        <FpsMeter key={mode} />
      </View>
      <Text style={styles.stats}>
        {ITEM_COUNT} items · mount {mountMs === null ? '…' : `${mountMs} ms`} ·{' '}
        {mode === 'scrollview' ? 'all rows rendered' : 'virtualised'}
      </Text>

      {mode === 'scrollview' ? (
        <ScrollView key="sv" onLayout={onListLayout}>
          {data.map((item, index) => (
            <ListItem key={item.id} index={index} title={item.title} subtitle={item.subtitle} />
          ))}
        </ScrollView>
      ) : (
        <FlatList
          key="fl"
          data={data}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          getItemLayout={getItemLayout}
          initialNumToRender={15}
          maxToRenderPerBatch={10}
          windowSize={11}
          removeClippedSubviews
          onLayout={onListLayout}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  toolbar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: spacing.md,
  },
  segment: {
    flexDirection: 'row',
    backgroundColor: colors.surfaceMuted,
    borderRadius: radii.md,
    padding: spacing.xxs,
  },
  segmentBtn: { paddingVertical: spacing.sm, paddingHorizontal: spacing.md, borderRadius: radii.md },
  segmentBtnActive: { backgroundColor: colors.primary },
  segmentText: { ...typography.caption, color: colors.textPrimary },
  segmentTextActive: { color: colors.onPrimary, fontWeight: '600' },
  stats: { ...typography.caption, paddingHorizontal: spacing.md, paddingBottom: spacing.sm },
});
