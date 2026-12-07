/**
 * Task 2 — Flexbox layout challenge.
 *
 * Recreates the two Midsemester Figma frames in /midsem:
 *   "iPhone 13 mini - 3"  → Invest tab
 *   "iPhone 13 mini - 4"  → Feed tab
 *
 * Every screen is header / scrollable body / fixed footer, laid out with
 * Flexbox only: no position: 'absolute', no Dimensions, no hardcoded screen
 * heights. Even the Feed overlays (back button, headline, progress track)
 * are placed with flex rows and columns instead of absolute positioning.
 *
 *   root ─ flex: 1, column
 *   ├─ body ─ flex: 1          (Invest: ScrollView, Feed: full-height card)
 *   └─ footer ─ flexShrink: 0  (tab bar, row, each tab flex: 1)
 *
 * Image assets in assets/midsem were cropped from the Figma PNG exports.
 */
import { useState } from 'react';
import {
  ActivityIndicator,
  Image,
  ImageBackground,
  ImageSourcePropType,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import {
  useFonts,
  Outfit_400Regular,
  Outfit_500Medium,
  Outfit_600SemiBold,
  Outfit_700Bold,
} from '@expo-google-fonts/outfit';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { midsemColors as c, midsemFonts as f, radii, spacing } from '../theme';

type IconName = keyof typeof MaterialCommunityIcons.glyphMap;
// Only Invest and Feed are in the Midsemester frames; Home/Energy are visual only.
type Tab = 'home' | 'energy' | 'invest' | 'feed';

const IMG = {
  coinPlant: require('../../assets/midsem/coin-plant.png'),
  map: require('../../assets/midsem/map.png'),
  stock1: require('../../assets/midsem/stock-1.png'),
  stock2: require('../../assets/midsem/stock-2.png'),
  active1: require('../../assets/midsem/active-1.png'),
  active2: require('../../assets/midsem/active-2.png'),
  feedHero: require('../../assets/midsem/feed-hero.png'),
};

type Stock = { id: string; name: string; change: string; returns: string; period: string; image: ImageSourcePropType };

const AVAILABLE: Stock[] = [
  { id: 'a1', name: 'Millmando', change: '0.523', returns: '15.8%', period: '3 months', image: IMG.stock1 },
  { id: 'a2', name: 'Millmando', change: '0.267', returns: '7.5%', period: '9 months', image: IMG.stock2 },
  { id: 'a3', name: 'Millmando', change: '0.311', returns: '7.2%', period: '6 months', image: IMG.stock1 },
];

const ACTIVE: Stock[] = [
  { id: 'b1', name: 'Millmando', change: '0.418', returns: '12.4%', period: '6 months', image: IMG.active1 },
  { id: 'b2', name: 'Millmando', change: '0.192', returns: '5.9%', period: '12 months', image: IMG.active2 },
  { id: 'b3', name: 'Millmando', change: '0.274', returns: '8.1%', period: '9 months', image: IMG.stock2 },
];

const TABS: { key: Tab; label: string; icon: IconName; activeIcon: IconName }[] = [
  { key: 'home', label: 'Home', icon: 'view-dashboard-outline', activeIcon: 'view-dashboard' },
  { key: 'energy', label: 'Energy', icon: 'lightning-bolt-outline', activeIcon: 'lightning-bolt' },
  { key: 'invest', label: 'Invest', icon: 'pine-tree-variant-outline', activeIcon: 'pine-tree' },
  { key: 'feed', label: 'Feed', icon: 'newspaper-variant-outline', activeIcon: 'newspaper-variant' },
];

export default function FlexboxLayoutScreen() {
  const [tab, setTab] = useState<Tab>('invest');
  const insets = useSafeAreaInsets();
  const [fontsLoaded] = useFonts({ Outfit_400Regular, Outfit_500Medium, Outfit_600SemiBold, Outfit_700Bold });

  if (!fontsLoaded) {
    return (
      <View style={[styles.root, styles.center]}>
        <ActivityIndicator color={c.text} />
      </View>
    );
  }

  return (
    <View style={styles.root}>
      {tab === 'feed' ? <FeedBody onBack={() => setTab('invest')} /> : <InvestBody />}

      {/* Fixed footer: sits outside the scrolling body, so it never moves. */}
      <View style={[styles.footer, { paddingBottom: Math.max(insets.bottom, spacing.md) }]}>
        {TABS.map((t) => {
          const active = t.key === tab;
          const enabled = t.key === 'invest' || t.key === 'feed';
          return (
            <Pressable key={t.key} style={styles.tab} disabled={!enabled} onPress={() => setTab(t.key)}>
              <View style={[styles.tabIndicator, active && styles.tabIndicatorActive]} />
              <MaterialCommunityIcons name={active ? t.activeIcon : t.icon} size={28} color={c.text} />
              <Text style={styles.tabLabel}>{t.label}</Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

/* ---------------- Invest tab (frame 3) ---------------- */

function InvestBody() {
  return (
    <>
      {/* Header */}
      <View style={styles.header}>
        <MaterialCommunityIcons name="alert-decagram-outline" size={24} color={c.text} />
      </View>

      {/* Scrollable body */}
      <ScrollView style={styles.body} contentContainerStyle={styles.bodyContent} showsVerticalScrollIndicator={false}>
        <View style={styles.summaryCard}>
          <View style={styles.summaryText}>
            <View style={styles.increasePill}>
              <MaterialCommunityIcons name="chevron-double-up" size={13} color={c.accent} />
              <Text style={styles.increaseText}>5.041% aggregated increase</Text>
            </View>
            <Text style={styles.summaryLabel}>Total investment</Text>
            <Text style={styles.summaryValue}>$4,251.56</Text>
          </View>
          <Image source={IMG.coinPlant} style={styles.coinPlant} resizeMode="contain" />
        </View>

        <Image source={IMG.map} style={styles.map} resizeMode="cover" />

        <Section title="Available Stocks" data={AVAILABLE} />
        <Section title="Active investments" data={ACTIVE} />
      </ScrollView>
    </>
  );
}

function Section({ title, data }: { title: string; data: Stock[] }) {
  return (
    <View style={styles.section}>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>{title}</Text>
        <Pressable style={styles.seeAll}>
          <Text style={styles.seeAllText}>See all</Text>
          <MaterialCommunityIcons name="chevron-right" size={20} color={c.text} />
        </Pressable>
      </View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.cardRowScroller}
        contentContainerStyle={styles.cardRow}
      >
        {data.map((s) => (
          <StockCard key={s.id} stock={s} />
        ))}
      </ScrollView>
    </View>
  );
}

function StockCard({ stock }: { stock: Stock }) {
  return (
    <View style={styles.stockCard}>
      <Image source={stock.image} style={styles.stockImage} resizeMode="cover" />
      <View style={styles.stockTitleRow}>
        <Text style={styles.stockName} numberOfLines={1}>{stock.name}</Text>
        <View style={styles.changePill}>
          <MaterialCommunityIcons name="chevron-double-up" size={12} color={c.accent} />
          <Text style={styles.changeText}>{stock.change}</Text>
        </View>
      </View>
      <Text style={styles.stockReturns} numberOfLines={1}>
        <Text style={styles.stockReturnsBold}>{stock.returns}</Text> returns in {stock.period}
      </Text>
    </View>
  );
}

/* ---------------- Feed tab (frame 4) ---------------- */

function FeedBody({ onBack }: { onBack: () => void }) {
  return (
    <View style={styles.body}>
      <ImageBackground source={IMG.feedHero} style={styles.feedCard} imageStyle={styles.feedImage} resizeMode="cover">
        {/* Left column: back button at the top, headline at the bottom (space-between). */}
        <View style={styles.feedContent}>
          <Pressable style={styles.backButton} onPress={onBack} accessibilityLabel="Back">
            <MaterialCommunityIcons name="chevron-left" size={28} color={c.text} />
          </Pressable>
          <Text style={styles.feedHeadline}>Creating energy hurricanes in the environment.</Text>
        </View>

        {/* Right column: story progress (thumb + remaining track). */}
        <View style={styles.progressColumn}>
          <View style={styles.progressThumb} />
          <View style={styles.progressTrack} />
        </View>
      </ImageBackground>
    </View>
  );
}

const CARD_WIDTH = 164;

const styles = StyleSheet.create({
  root: { flex: 1, flexDirection: 'column', backgroundColor: c.background },
  center: { alignItems: 'center', justifyContent: 'center' },

  /* Header */
  header: {
    flexShrink: 0,
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingHorizontal: spacing.lg + spacing.xs,
    paddingTop: spacing.xl,
    paddingBottom: spacing.sm,
  },

  /* Body */
  body: { flex: 1 },
  bodyContent: { paddingHorizontal: spacing.lg, paddingBottom: spacing.xl, gap: spacing.lg },

  summaryCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: c.summaryCard,
    borderRadius: 18,
    paddingLeft: spacing.sm,
    paddingRight: spacing.lg,
    paddingVertical: spacing.sm,
  },
  summaryText: { flex: 1, alignItems: 'flex-start' },
  increasePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xxs,
    backgroundColor: c.pill,
    borderRadius: radii.pill,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xxs,
  },
  increaseText: { fontFamily: f.regular, fontSize: 11, color: c.accent },
  summaryLabel: { fontFamily: f.regular, fontSize: 13, color: c.text, marginTop: spacing.md, marginLeft: spacing.xs },
  summaryValue: { fontFamily: f.semibold, fontSize: 18, color: c.text, marginTop: spacing.xs, marginLeft: spacing.xs },
  coinPlant: { width: 95, height: 80 },

  map: { width: '100%', height: 158, borderRadius: 18 },

  section: { gap: spacing.md },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  sectionTitle: { fontFamily: f.regular, fontSize: 17, color: c.text },
  seeAll: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xxs,
    paddingLeft: spacing.md,
    paddingRight: spacing.sm,
    paddingVertical: spacing.xxs,
    borderRadius: radii.pill,
    borderWidth: 1,
    borderColor: c.seeAllBorder,
    backgroundColor: c.seeAllBg,
  },
  seeAllText: { fontFamily: f.regular, fontSize: 15, color: c.text },

  // Negative horizontal margin cancels the body padding so the row runs to the
  // screen edges (the third card peeks in, as in the design); padding restores the inset.
  cardRowScroller: { marginHorizontal: -spacing.lg },
  cardRow: { gap: spacing.sm + spacing.xxs, paddingHorizontal: spacing.lg },
  stockCard: {
    width: CARD_WIDTH,
    backgroundColor: c.card,
    borderRadius: 18,
    padding: spacing.sm,
    paddingBottom: spacing.md,
  },
  stockImage: { width: '100%', height: 120, borderRadius: radii.md + 2 },
  stockTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: spacing.sm,
  },
  stockName: { flex: 1, fontFamily: f.medium, fontSize: 16, color: c.text },
  changePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 1,
    backgroundColor: c.seeAllBg,
    borderRadius: radii.pill,
    paddingHorizontal: spacing.xs + 2,
    paddingVertical: 1,
  },
  changeText: { fontFamily: f.regular, fontSize: 10, color: c.accent },
  stockReturns: { fontFamily: f.regular, fontSize: 12, color: c.textDim, marginTop: spacing.sm },
  stockReturnsBold: { fontFamily: f.medium, color: c.text },

  /* Feed */
  feedCard: { flex: 1, flexDirection: 'row' },
  feedImage: { borderRadius: 24 },
  feedContent: {
    flex: 1,
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xl,
    paddingBottom: spacing.xl,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: radii.pill,
    backgroundColor: c.backButton,
    alignItems: 'center',
    justifyContent: 'center',
  },
  feedHeadline: { fontFamily: f.bold, fontSize: 40, lineHeight: 48, color: c.text, maxWidth: 250 },
  progressColumn: {
    width: 4,
    marginRight: spacing.lg,
    marginTop: 132,
    marginBottom: spacing.xxxl,
    alignItems: 'center',
    gap: spacing.sm,
  },
  progressThumb: { width: 4, height: 38, borderRadius: 2, backgroundColor: c.text },
  progressTrack: { flex: 1, width: 2, borderRadius: 1, backgroundColor: c.track },

  /* Footer */
  footer: {
    flexShrink: 0,
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: c.background,
  },
  tab: { flex: 1, alignItems: 'center', gap: spacing.xs },
  tabIndicator: { width: 24, height: 3, borderBottomLeftRadius: 2, borderBottomRightRadius: 2, marginBottom: spacing.sm },
  tabIndicatorActive: { backgroundColor: c.text },
  tabLabel: { fontFamily: f.regular, fontSize: 13, color: c.text },
});
