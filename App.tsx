import React, { useEffect } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { PaperProvider } from 'react-native-paper';
import { StatusBar } from 'expo-status-bar';
import { lightTheme } from './src/theme/theme';
import { RootNavigator } from './src/navigation/RootNavigator';
import { initDB } from './src/services/database';

export default function App() {
  useEffect(() => {
    const setupApp = async () => {
      try {
        await initDB();
      } catch (error) {
        console.error('❌ Failed to initialize app:', error);
      }
    };
    
    setupApp();
  }, []);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <PaperProvider theme={lightTheme}>
          <StatusBar backgroundColor={lightTheme.colors.background} />
          <RootNavigator />
        </PaperProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
