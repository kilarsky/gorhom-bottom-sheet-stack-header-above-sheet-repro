module.exports = {
  presets: ['module:@react-native/babel-preset'],
  // Required by Reanimated 3, and it has to be listed last.
  // https://docs.swmansion.com/react-native-reanimated/docs/3.x/fundamentals/getting-started/
  plugins: ['react-native-reanimated/plugin'],
};
