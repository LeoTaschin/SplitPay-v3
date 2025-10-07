import React, { useState, useEffect } from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { StatusBar } from 'expo-status-bar';
import { QueryClientProvider } from '@tanstack/react-query';
import { ThemeProvider, useTheme } from '@/styles/ThemeProvider';
import { queryClient } from '@/lib/queryClient';
import SplashScreen from '@/components/SplashScreen';
import WelcomeScreen from '@/components/WelcomeScreen';
import HomeScreen from '../src/components/HomeScreen';
import { AuthProvider, useAuth } from '../src/providers/AuthProvider';
import { useFonts } from 'expo-font';
import { hideAsync } from 'expo-splash-screen';
import {
  NunitoSans_400Regular,
  NunitoSans_500Medium,
  NunitoSans_600SemiBold,
  NunitoSans_700Bold,
} from '@expo-google-fonts/nunito-sans';

function AppContent() {
  const { isDark } = useTheme();
  const { isAuthenticated, isLoading: authLoading } = useAuth();
  const [isLoading, setIsLoading] = useState(true);
  const [fontsLoaded] = useFonts({
    'NunitoSans_400Regular': NunitoSans_400Regular,
    'NunitoSans_500Medium': NunitoSans_500Medium,
    'NunitoSans_600SemiBold': NunitoSans_600SemiBold,
    'NunitoSans_700Bold': NunitoSans_700Bold,
  });

  useEffect(() => {
    if (fontsLoaded) {
      hideAsync();
    }
  }, [fontsLoaded]);

  const handleSplashFinish = () => {
    setIsLoading(false);
  };

  // Mostrar SplashScreen até que fontes carreguem E auth termine
  if (isLoading || !fontsLoaded || authLoading) {
    return <SplashScreen onFinish={handleSplashFinish} />;
  }

  // Após SplashScreen, mostrar tela correta diretamente
  if (isAuthenticated) {
    return (
      <>
        <StatusBar style={isDark ? 'light' : 'dark'} />
        <HomeScreen />
      </>
    );
  }

  return (
    <>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      <WelcomeScreen
        onGoogleLogin={() => {}}
        onAppleLogin={() => {}}
        onCreateAccount={() => {}}
        onLogin={() => {}}
      />
    </>
  );
}

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <QueryClientProvider client={queryClient}>
        <ThemeProvider>
          <AuthProvider>
            <AppContent />
          </AuthProvider>
        </ThemeProvider>
      </QueryClientProvider>
    </GestureHandlerRootView>
  );
}
