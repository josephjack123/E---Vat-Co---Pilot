import React, { useMemo, useState } from 'react';
import { SafeAreaView, View, StatusBar } from 'react-native';
import { colors, spacing } from './src/theme';
import HomeScreen from './src/screens/HomeScreen';
import CalculatorScreen from './src/screens/CalculatorScreen';
import ResultsScreen from './src/screens/ResultsScreen';

// Future Phase: Replace simple state navigation with react-navigation when adding more features

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('home'); // 'home' | 'calculator' | 'results'
  const [amount, setAmount] = useState(0);
  const [vatAmount, setVatAmount] = useState(0);
  const [totalAmount, setTotalAmount] = useState(0);

  const screen = useMemo(() => {
    if (currentScreen === 'home') {
      return (
        <HomeScreen
          onGetStarted={() => setCurrentScreen('calculator')}
        />
      );
    }

    if (currentScreen === 'calculator') {
      return (
        <CalculatorScreen
          onBack={() => setCurrentScreen('home')}
          onCalculate={({ baseAmount, vat, total }) => {
            setAmount(baseAmount);
            setVatAmount(vat);
            setTotalAmount(total);
            setCurrentScreen('results');
          }}
        />
      );
    }

    return (
      <ResultsScreen
        baseAmount={amount}
        vatAmount={vatAmount}
        totalAmount={totalAmount}
        onCalculateAgain={() => setCurrentScreen('calculator')}
        onGoHome={() => setCurrentScreen('home')}
      />
    );
  }, [currentScreen, amount, vatAmount, totalAmount]);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.white }}>
      <StatusBar barStyle="dark-content" />
      <View style={{ flex: 1, padding: spacing.lg, backgroundColor: colors.gray100 }}>
        {screen}
      </View>
    </SafeAreaView>
  );
}