# `@react-navigation/stack` header renders above the bottom sheet

Open a `BottomSheetModal` tall enough to reach the top of the screen and the
`@react-navigation/stack` header still draws on top of it.

![iOS: the stack header keeps drawing over the sheet once it is open](./docs/ios-stack-header.gif)

`BottomSheetModal` sits next to `NavigationContainer`, a level above the screens. The
content is a `BottomSheetFlatList` of 30 items at `snapPoints={['90%']}`, so the sheet
reaches the header.

The navigation header is semi-transparent and borderless, so you can see the sheet's
list through it. That shows the sheet reaches the header and gets painted underneath,
instead of stopping short of it.

## Versions

|                                  |         |
| -------------------------------- | ------- |
| `@gorhom/bottom-sheet`           | 5.2.14  |
| `@react-navigation/stack`        | 7.10.22 |
| `@react-navigation/native`       | 7.3.16  |
| `react-native`                   | 0.81.6  |
| `react`                          | 19.1.4  |
| `react-native-reanimated`        | 3.19.5  |
| `react-native-gesture-handler`   | 2.28.0  |
| `react-native-screens`           | 4.16.0  |
| `react-native-safe-area-context` | 5.6.0   |

iOS only. Android renders the sheet above the header correctly.

## The `fmt` patch in `ios/Podfile`

`ios/Podfile` carries a `post_install` hook setting `FMT_USE_CONSTEVAL=0` and
`CLANG_CXX_LANGUAGE_STANDARD=c++17` on the `fmt` and `RCT-Folly` pods. Without it this
project does not compile on Xcode 26.4+
([react-native#55601](https://github.com/facebook/react-native/issues/55601)).

## Run

```sh
npm install
cd ios && pod install && cd ..
npx react-native run-ios
```

## Steps

1. Launch the app.
2. Tap **Open sheet**.
3. Look at the top edge of the sheet where it meets the navigation header.

## Expected

The sheet covers the header the same way it covers the rest of the screen.

## Actual

The header draws over the sheet, with the sheet's list visible through the
semi-transparent header.

## Workaround

Set `containerStyle={{ zIndex: 1 }}` on the `BottomSheetModal`.
