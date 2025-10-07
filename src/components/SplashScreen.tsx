import React, { useEffect, useRef } from 'react';
import {
  Image,
  StyleSheet,
  Animated,
  StatusBar,
  Dimensions,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '@/styles/ThemeProvider';
import { createScaleUpAnimation, createFadeOutBackgroundAnimation } from '@/lib/animations';

interface SplashScreenProps {
  onFinish: () => void;
}

const { width } = Dimensions.get('window');

export default function SplashScreen({ onFinish }: SplashScreenProps) {
  const { palette } = useTheme();
  const insets = useSafeAreaInsets();
  
  // Usar presets de animação
  const scaleAnimation = useRef(createScaleUpAnimation()).current;
  const fadeOutAnimation = useRef(createFadeOutBackgroundAnimation()).current;

  useEffect(() => {
    // Animação de entrada (scale up)
    scaleAnimation.start();

    // Animação de fade out após 1.4 segundos
    const timer = setTimeout(() => {
      fadeOutAnimation.start(() => {
        onFinish();
      });
    }, 1400);

    return () => {
      clearTimeout(timer);
      scaleAnimation.stop();
      fadeOutAnimation.stop();
    };
  }, [scaleAnimation, fadeOutAnimation, onFinish]);

  const dynamicStyles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: palette.background,
      justifyContent: 'center',
      alignItems: 'center',
      paddingTop: insets.top,
      paddingBottom: insets.bottom,
      paddingLeft: insets.left,
      paddingRight: insets.right,
    },
  });

  return (
    <Animated.View 
      style={[
        dynamicStyles.container,
        {
          opacity: fadeOutAnimation.backgroundAnim,
        }
      ]}
    >
      <StatusBar hidden />
      <Animated.View
        style={[
          styles.logoContainer,
          {
            opacity: fadeOutAnimation.fadeAnim,
            transform: [{ scale: scaleAnimation.scaleAnim }],
          },
        ]}
      >
        <Image
          source={require('../../assets/icon.png')}
          style={styles.logo}
          resizeMode="contain"
        />
      </Animated.View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  logoContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    width: width * 0.4, // 40% da largura da tela
    height: width * 0.4, // Mantém proporção quadrada
    maxWidth: 200,
    maxHeight: 200,
  },
});
