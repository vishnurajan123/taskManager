import React, { useEffect } from 'react';
import { Platform, StatusBar, useColorScheme } from 'react-native';
import RNShake from 'react-native-shake';

import './global.css';
import { Routes, navigationRef } from '@routes';
import { KeyboardProvider } from 'react-native-keyboard-controller';
import { SCREEN_ROUTES } from '@constants';
import { useUserStore } from '@store';

if (__DEV__) {
  require('./ReactotronConfig');
}

function App() {
  const isDarkMode = useColorScheme() === 'dark';
  const { isAuthenticated } = useUserStore();

  useEffect(() => {
    const subscription = RNShake.addListener(() => {
      if (isAuthenticated && navigationRef.isReady()) {
        const currentRoute = navigationRef.getCurrentRoute();
        // Prevent navigating if the user is already on the Create Task screen
        if (currentRoute?.name !== SCREEN_ROUTES.CREATE_TASK) {
          navigationRef.navigate(SCREEN_ROUTES.CREATE_TASK, { isEdit: false });
        }
      }
    });

    return () => {
      subscription.remove();
    };
  }, [isAuthenticated]);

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
