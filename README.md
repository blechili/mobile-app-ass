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

**Results** (fill in from your own run):

| Metric | ScrollView | FlatList |
|---|---|---|
| Mount time (ms) | | |
| Min UI FPS while scrolling | | |
| Min JS FPS while scrolling | | |
| RAM (MB) | | |

**Expected outcome:** ScrollView takes noticeably longer to mount and uses more memory, because it builds all 1,000 rows up front. Once mounted it can scroll smoothly, since everything is already rendered. FlatList mounts almost instantly and keeps memory flat. Very fast flings may briefly show blank space while rows render. FlatList is the right choice for long or unbounded lists.

---

## 2. Flexbox layout: header, scrollable body, fixed footer

`FlexboxLayoutScreen.tsx` uses only Flexbox. It has no `position: 'absolute'`, no `Dimensions`, and no hardcoded screen heights.

- **Root:** `flex: 1, flexDirection: 'column'`.
- **Header:** `flexShrink: 0`, `flexDirection: 'row'`, `justifyContent: 'space-between'`.
- **Body:** a `ScrollView` with `flex: 1`. It takes all remaining space and scrolls on its own.
- **Inside the body:** stat tiles use `flex: 1` each. The quick-link grid uses `flexWrap: 'wrap'` with `flexBasis: '48%'`. List rows use `avatar | flex:1 text | badge`.
- **Footer:** `flexShrink: 0`, `flexDirection: 'row'`, `justifyContent: 'space-around'`. It stays fixed because it sits outside the ScrollView. A safe-area bottom inset is added as padding.

> Change the labels and colours to match your Midsemester screenshot. The structure is what the task asks for.

---

## 3. Platform styling: iOS shadow vs Android elevation

`theme.elevation(level)` uses `Platform.select`:

- **iOS** uses `shadowColor`, `shadowOffset`, `shadowOpacity` and `shadowRadius`.
- **Android** uses `elevation` (2, 6 or 12). Android ignores the iOS shadow props.
- **Web** falls back to `boxShadow`.

`Card` applies `elevation(level)`. `PlatformCardScreen` shows a card at each level, the active platform, and the exact style object in use.

The original `CardBefore` had only iOS shadow props, so **on Android it showed no shadow at all**. That was the bug this task fixes.

**Verification:** run the Platform styling screen on both the iOS simulator and the Android emulator, and take a screenshot of each.

| iOS simulator | Android emulator |
|---|---|
| _screenshot_ | _screenshot_ |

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
