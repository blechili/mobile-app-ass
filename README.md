# Mobile Application Assignment

An Expo (React Native + TypeScript) app with one screen per task. Open the app and pick a task from the menu.

## Run it

```bash
npm install
npx expo start
```

Then press **a** to open the Android emulator or **i** to open the iOS simulator. The iOS simulator needs macOS. On Windows, use Expo Go on a physical iPhone instead.

## Project structure

```
App.tsx                         menu + simple screen switching
src/theme.ts                    Task 4: design tokens
src/components/Card.tsx         themed + platform-aware shadow (Tasks 3 & 4)
src/components/PrimaryButton.tsx  themed (Task 4)
src/components/ListItem.tsx     themed, memoised row (Tasks 1 & 4)
src/components/before/          the same three components before the refactor
src/components/FpsMeter.tsx     on-screen JS FPS counter
src/screens/ListPerformanceScreen.tsx   Task 1
src/screens/FlexboxLayoutScreen.tsx     Task 2
src/screens/PlatformCardScreen.tsx      Task 3
src/screens/ThemeDemoScreen.tsx         Task 4
```

---

## 1. List performance: ScrollView vs FlatList (1,000 items)

`ListPerformanceScreen.tsx` renders the same 1,000 `ListItem` rows two ways. Use the toggle at the top to switch between them.

| | ScrollView | FlatList |
|---|---|---|
| Rows rendered on mount | all 1,000 | ~15 (`initialNumToRender`), more as you scroll |
| Memory | grows with list size | roughly constant (`windowSize={11}`) |
| Optimisations | none | `getItemLayout`, `keyExtractor`, `removeClippedSubviews`, memoised `renderItem` and `ListItem` |

**How to measure**

1. Open the dev menu (Android emulator: `Ctrl+M`; iOS simulator: `Cmd+D`; device: shake) and choose **Show Performance Monitor**. It shows UI and JS thread FPS and RAM.
2. Pick **ScrollView**. Note the mount time printed under the toggle.
3. Fling-scroll top to bottom and back 3 times. Record the lowest UI and JS FPS, and RAM.
4. Repeat with **FlatList**.

The corner badge also shows live JS FPS and the lowest value since you switched mode.

**Results**: measured on an iPhone in Expo Go, using the in-app badge and React Native's Performance Monitor.

| Metric | ScrollView | FlatList | Difference |
|---|---|---|---|
| Mount time | **881 ms** | **90 ms** | FlatList ~9.8× faster |
| Min JS FPS while fling-scrolling (in-app badge) | 58 | 57 | about the same |
| UI FPS (Performance Monitor) | 60 | 60 | same |
| RAM (Performance Monitor) | **453.88 MB** | **282.60 MB** | FlatList uses ~171 MB (~38%) less |
| Hermes JS heap | 49.24 MB | 37.60 MB | FlatList uses ~12 MB less |

| ScrollView | FlatList |
|---|---|
| <img src="screenshots/task1-scrollview.jpeg" width="260"> | <img src="screenshots/task1-flatlist.jpeg" width="260"> |
| <img src="screenshots/task1-perfmon-scrollview.jpeg" width="260"> | <img src="screenshots/task1-perfmon-flatlist.jpeg" width="260"> |

**What the results show**

- **Start-up cost.** ScrollView took 881 ms to appear because it creates all 1,000 rows before showing anything. FlatList rendered only the first screenful (`initialNumToRender={15}`) and appeared in 90 ms.
- **Memory.** ScrollView keeps all 1,000 rows in memory: about 171 MB more RAM and 12 MB more JS heap. FlatList keeps only a window of rows around the viewport (`windowSize={11}`) and recycles the rest, so its memory stays flat no matter how long the list is.
- **Scrolling smoothness.** On this phone both stayed at about 60 FPS (min 57 to 58). A modern iPhone has enough power to scroll 1,000 simple rows either way. The difference appears in mount time and memory. On a low-end Android device, or with heavier rows, ScrollView's memory use would start to drop frames and could crash the app.
- **Conclusion.** For long or unbounded lists, use FlatList. ScrollView suits short, fixed content such as forms and settings pages.

---

## 2. Flexbox layout: header, scrollable body, fixed footer

`FlexboxLayoutScreen.tsx` recreates the two Midsemester Figma frames in [`midsem/`](midsem/):

| Figma frame | Tab in the app |
|---|---|
| `iPhone 13 mini - 3.png` | **Invest**: alert icon header, total-investment card, map, *Available Stocks* and *Active investments* rows |
| `iPhone 13 mini - 4.png` | **Feed**: full-height story card with a back button, headline and progress track |

Tap **Invest** or **Feed** in the footer to switch between them.

**Flexbox only.** The screen has no `position: 'absolute'`, no `Dimensions` and no hardcoded screen heights.

```
root            flex: 1, flexDirection: column
├─ header       flexShrink: 0, row, justifyContent: flex-end   (alert icon)
├─ body         flex: 1  → ScrollView, takes all remaining height
│   ├─ summary card    row: text column (flex: 1) | illustration
│   ├─ map             width: 100%
│   └─ section × 2     header row (space-between: title | "See all" pill)
│                      + horizontal ScrollView of cards (gap)
└─ footer       flexShrink: 0, row, each tab flex: 1 (outside the ScrollView, so it stays fixed)
```

The Feed card overlays use Flexbox too, not absolute positioning. The `ImageBackground` is a **row**:
- The left column is `flex: 1` with `justifyContent: 'space-between'`, which puts the back button at the top and the headline at the bottom.
- The right column holds the progress thumb, plus a track with `flex: 1` that fills the remaining height.

Horizontal card rows use a negative `marginHorizontal` to cancel the body padding, so they run to the screen edge like in the design.

The colours were sampled from the Figma PNGs and live in `theme.ts` (`midsemColors`). The font is Outfit (`@expo-google-fonts/outfit`), and the icons come from `@expo/vector-icons`. The images in `assets/midsem/` were cropped from the Figma exports, so they're lower resolution than the originals. Exporting them directly from Figma would make them sharper.

---

## 3. Platform styling: iOS shadow vs Android elevation

`theme.elevation(level)` uses `Platform.select`:

- **iOS** uses `shadowColor`, `shadowOffset`, `shadowOpacity` and `shadowRadius`.
- **Android** uses `elevation` (2, 6 or 12). Android ignores the iOS shadow props.
- **Web** falls back to `boxShadow`.

`Card` applies `elevation(level)`. The **Platform styling** screen shows:
- which platform the app is running on
- the old card next to the new card
- the new card at each level (None, Low, Medium, High), with the style values in use

The original `CardBefore` had only iOS shadow props, so **on Android it showed no shadow at all**. That was the bug this task fixes.

**Verification**

| iOS (iPhone, iOS 18.3.1, Expo Go) |
|---|
| <img src="screenshots/task3-ios.jpeg" width="260"> |

**On iOS** both the old and new cards have a shadow, because both use the iOS shadow props. The four levels get stronger as the values increase, from no shadow up to radius 16 · opacity 0.2 · y 10.

**Android.** I couldn't test on Android: I had no Android device, and my internet was too slow to download the Android emulator (about 2 GB). Based on the code, this is what the same screen shows on Android:
- The **Before** card has **no shadow** and looks flat. Android ignores `shadowColor`, `shadowOffset`, `shadowOpacity` and `shadowRadius`.
- The **After** card and the level cards use `elevation` (`0`, `2`, `6`, `12`), so they get Android's native shadow, getting stronger from None to High.
- The "Running on" banner says Android, and each card's note reads `elevation: N` instead of the iOS values.

To check it, open the app on an Android phone or emulator through Expo Go, or use the Android preview in Expo Snack.

---

## 4. Design token system

`src/theme.ts` defines:

- a primitive `palette`, which is private
- semantic `colors` (`primary`, `surface`, `textSecondary`, and so on)
- `spacing` on a 4-pt grid
- `radii`
- `fontSizes`, `fontWeights` and composed `typography` styles
- an `elevation()` helper

Three components were refactored from hardcoded values to tokens. The originals are kept in `src/components/before/` for comparison.

| Component | Before | After |
|---|---|---|
| `Card` | `'#ffffff'`, `12`, `16`, `'#111827'`, iOS-only shadow | `colors.surface`, `radii.lg`, `spacing.lg`, `typography.subheading`, `elevation()` |
| `PrimaryButton` | `'#2563EB'`, `12/24`, `8`, `'#fff'` | `colors.primary`, `spacing.md/xl`, `radii.md`, `typography.label` (+ pressed and disabled tokens) |
| `ListItem` | `'#E5E7EB'`, `20`, `16`, `'#6B7280'` | `colors.border`, `radii.pill`, `spacing.lg`, `typography.caption` |

The **Design tokens** screen renders each before/after pair together. They look the same, which shows the refactor changed where the values come from, not how the UI looks.
