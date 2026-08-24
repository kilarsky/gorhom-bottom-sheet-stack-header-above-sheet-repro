/**
 * @format
 */

// Must be the first import, per the Gesture Handler installation docs.
// https://docs.swmansion.com/react-native-gesture-handler/docs/fundamentals/installation
import 'react-native-gesture-handler';

import { AppRegistry } from 'react-native';
import App from './App';
import { name as appName } from './app.json';

AppRegistry.registerComponent(appName, () => App);
