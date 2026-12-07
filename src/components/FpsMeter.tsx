/**
 * Small on-screen JS-thread FPS counter using requestAnimationFrame.
 * Complements (does not replace) React Native's Performance Monitor,
 * which also shows the UI-thread FPS.
 */
import { useEffect, useRef, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, radii, spacing, typography } from '../theme';

export default function FpsMeter() {
  const [fps, setFps] = useState<number | null>(null);
  const [minFps, setMinFps] = useState<number | null>(null);
  const frames = useRef(0);
  const last = useRef(0);

  useEffect(() => {
    last.current = Date.now();
    let id: number;
    const loop = () => {
      frames.current += 1;
      const now = Date.now();
      if (now - last.current >= 1000) {
        const value = Math.round((frames.current * 1000) / (now - last.current));
        setFps(value);
        setMinFps((m) => (m === null ? value : Math.min(m, value)));
        frames.current = 0;
        last.current = now;
      }
      id = requestAnimationFrame(loop);
    };
    id = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(id);
  }, []);

  // Grey until the first one-second sample is in.
  const color =
    fps === null ? colors.textMuted : fps >= 55 ? colors.success : fps >= 40 ? colors.warning : colors.danger;

  return (
    <View style={styles.wrap}>
      <Text style={[styles.text, { color }]}>JS {fps ?? '–'} fps</Text>
      <Text style={styles.min}>min {minFps ?? '–'}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    gap: spacing.sm,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: radii.sm,
    backgroundColor: colors.textPrimary,
  },
  text: { ...typography.caption, fontWeight: '700' },
  min: { ...typography.caption, color: colors.textInverse },
});
