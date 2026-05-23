/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { Platform, StatusBar, useColorScheme } from 'react-native';

import './global.css';
import { Routes } from '@routes';
import { KeyboardProvider } from 'react-native-keyboard-controller';

if (__DEV__) {
  require('./ReactotronConfig');
}

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <KeyboardProvider navigationBarTranslucent>
      {Platform.OS === 'android' ? (
        <StatusBar
          backgroundColor="transparent"
          translucent
          barStyle="dark-content"
        />
      ) : (
        <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      )}
      <Routes />
    </KeyboardProvider>
  );
}

export default App;
