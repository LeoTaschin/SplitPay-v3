// src/lib/animations.ts
import { Animated } from 'react-native';

export interface AnimationConfig {
  duration: number;
  useNativeDriver: boolean;
}

export interface FadeAnimation {
  fadeAnim: Animated.Value;
  start: (callback?: () => void) => void;
  reset: () => void;
  stop: () => void;
}

export interface ScaleAnimation {
  scaleAnim: Animated.Value;
  start: (callback?: () => void) => void;
  stop: () => void;
}

export interface BackgroundFadeAnimation {
  backgroundAnim: Animated.Value;
  start: (callback?: () => void) => void;
  stop: () => void;
}

// Configurações padrão
export const ANIMATION_CONFIGS = {
  // Fade rápido (entrada)
  fadeIn: {
    duration: 300,
    useNativeDriver: true,
  },
  
  // Fade médio (saída)
  fadeOut: {
    duration: 600,
    useNativeDriver: true,
  },
  
  // Fade lento (transições especiais)
  fadeSlow: {
    duration: 1000,
    useNativeDriver: true,
  },
  
  // Scale rápido
  scaleUp: {
    duration: 600,
    useNativeDriver: true,
  },
  
  // Background fade (sem native driver)
  backgroundFade: {
    duration: 600,
    useNativeDriver: false,
  },
} as const;

// Preset: Fade In (entrada suave)
export function createFadeInAnimation(
  initialValue: number = 0,
  config: AnimationConfig = ANIMATION_CONFIGS.fadeIn
): FadeAnimation {
  const fadeAnim = new Animated.Value(initialValue);
  
  return {
    fadeAnim,
    start: (callback?: () => void) => {
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: config.duration,
        useNativeDriver: config.useNativeDriver,
      }).start(callback);
    },
    reset: () => {
      fadeAnim.setValue(initialValue);
    },
    stop: () => {
      fadeAnim.stopAnimation();
    },
  };
}

// Preset: Fade Out (saída suave)
export function createFadeOutAnimation(
  initialValue: number = 1,
  config: AnimationConfig = ANIMATION_CONFIGS.fadeOut
): FadeAnimation {
  const fadeAnim = new Animated.Value(initialValue);
  
  return {
    fadeAnim,
    start: (callback?: () => void) => {
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: config.duration,
        useNativeDriver: config.useNativeDriver,
      }).start(callback);
    },
    reset: () => {
      fadeAnim.setValue(initialValue);
    },
    stop: () => {
      fadeAnim.stopAnimation();
    },
  };
}

// Preset: Scale Up (crescimento)
export function createScaleUpAnimation(
  initialValue: number = 0.8,
  config: AnimationConfig = ANIMATION_CONFIGS.scaleUp
): ScaleAnimation {
  const scaleAnim = new Animated.Value(initialValue);
  
  return {
    scaleAnim,
    start: (callback?: () => void) => {
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: config.duration,
        useNativeDriver: config.useNativeDriver,
      }).start(callback);
    },
    stop: () => {
      scaleAnim.stopAnimation();
    },
  };
}

// Preset: Background Fade (para fundos)
export function createBackgroundFadeAnimation(
  initialValue: number = 1,
  config: AnimationConfig = ANIMATION_CONFIGS.backgroundFade
): BackgroundFadeAnimation {
  const backgroundAnim = new Animated.Value(initialValue);
  
  return {
    backgroundAnim,
    start: (callback?: () => void) => {
      Animated.timing(backgroundAnim, {
        toValue: 0,
        duration: config.duration,
        useNativeDriver: config.useNativeDriver,
      }).start(callback);
    },
    stop: () => {
      backgroundAnim.stopAnimation();
    },
  };
}

// Preset: Fade In + Scale Up (entrada combinada)
export function createFadeInScaleAnimation(
  fadeConfig: AnimationConfig = ANIMATION_CONFIGS.fadeIn,
  scaleConfig: AnimationConfig = ANIMATION_CONFIGS.scaleUp
) {
  const fadeAnim = new Animated.Value(0);
  const scaleAnim = new Animated.Value(0.8);
  
  return {
    fadeAnim,
    scaleAnim,
    start: (callback?: () => void) => {
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: fadeConfig.duration,
          useNativeDriver: fadeConfig.useNativeDriver,
        }),
        Animated.timing(scaleAnim, {
          toValue: 1,
          duration: scaleConfig.duration,
          useNativeDriver: scaleConfig.useNativeDriver,
        }),
      ]).start(callback);
    },
    stop: () => {
      fadeAnim.stopAnimation();
      scaleAnim.stopAnimation();
    },
  };
}

// Preset: Fade Out + Background (saída combinada)
export function createFadeOutBackgroundAnimation(
  fadeConfig: AnimationConfig = ANIMATION_CONFIGS.fadeOut,
  backgroundConfig: AnimationConfig = ANIMATION_CONFIGS.backgroundFade
) {
  const fadeAnim = new Animated.Value(1);
  const backgroundAnim = new Animated.Value(1);
  
  return {
    fadeAnim,
    backgroundAnim,
    start: (callback?: () => void) => {
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 0,
          duration: fadeConfig.duration,
          useNativeDriver: fadeConfig.useNativeDriver,
        }),
        Animated.timing(backgroundAnim, {
          toValue: 0,
          duration: backgroundConfig.duration,
          useNativeDriver: backgroundConfig.useNativeDriver,
        }),
      ]).start(callback);
    },
    stop: () => {
      fadeAnim.stopAnimation();
      backgroundAnim.stopAnimation();
    },
  };
}

/**
 * Cria animação de slide up para modais
 */
export function createSlideUpAnimation() {
  const slideAnim = new Animated.Value(300); // Começa fora da tela

  return {
    slideAnim,
    start: (callback?: () => void) => {
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }).start(callback);
    },
    reset: () => {
      slideAnim.setValue(300);
    },
    stop: () => {
      slideAnim.stopAnimation();
    },
  };
}
