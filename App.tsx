import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import HomePage from './src/pages/HomePage';

const App = () => {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <HomePage />
    </SafeAreaView>
  );
};

export default App;
