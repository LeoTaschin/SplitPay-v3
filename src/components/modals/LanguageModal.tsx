import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Modal,
  Animated,
  Dimensions,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '@/styles/ThemeProvider';
import { useLanguage } from '@/hooks/useLanguage';
import { theme } from '@/styles/theme';
import { createFadeInAnimation, createSlideUpAnimation } from '@/lib/animations';

interface LanguageModalProps {
  visible: boolean;
  onClose: () => void;
  onLanguageChange?: (languageCode: string) => void;
}

const { height } = Dimensions.get('window');

export default function LanguageModal({ visible, onClose, onLanguageChange }: LanguageModalProps) {
  const { palette } = useTheme();
  const { supportedLanguages, currentLanguage, changeLanguage } = useLanguage();
  const insets = useSafeAreaInsets();
  
  // Animações
  const fadeInAnimation = useRef(createFadeInAnimation()).current;
  const slideUpAnimation = useRef(createSlideUpAnimation()).current;

  useEffect(() => {
    if (visible) {
      fadeInAnimation.start();
      slideUpAnimation.start();
    } else {
      fadeInAnimation.stop();
      slideUpAnimation.reset();
    }
  }, [visible, fadeInAnimation, slideUpAnimation]);

  const handleLanguageSelect = async (languageCode: string) => {
    // Usar callback personalizado se fornecido, senão usar função padrão
    if (onLanguageChange) {
      await onLanguageChange(languageCode);
    } else {
      await changeLanguage(languageCode as any);
    }
    onClose();
  };

  const dynamicStyles = StyleSheet.create({
    overlay: {
      flex: 1,
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
      justifyContent: 'flex-end',
    },
    modal: {
      backgroundColor: palette.surface,
      borderTopLeftRadius: theme.radius.lg,
      borderTopRightRadius: theme.radius.lg,
      paddingTop: theme.spacing(4),
      paddingBottom: insets.bottom + theme.spacing(4),
      paddingHorizontal: theme.spacing(4),
      maxHeight: height * 0.6,
    },
    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: theme.spacing(6),
    },
    title: {
      ...theme.typography.h2,
      color: palette.text,
    },
    closeButton: {
      padding: theme.spacing(1),
    },
    closeButtonText: {
      ...theme.typography.button,
      color: palette.textSecondary,
    },
    languageList: {
      gap: theme.spacing(2),
    },
    languageItem: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingVertical: theme.spacing(3),
      paddingHorizontal: theme.spacing(4),
      borderRadius: theme.radius.md,
      backgroundColor: palette.background,
      borderWidth: 1,
      borderColor: palette.surfaceDivider,
    },
    selectedLanguageItem: {
      backgroundColor: theme.colors.verdeMain + '20',
      borderColor: theme.colors.verdeMain,
    },
    languageFlag: {
      ...theme.typography.h3,
      marginRight: theme.spacing(3),
    },
    languageName: {
      ...theme.typography.body,
      color: palette.text,
      flex: 1,
    },
    selectedLanguageName: {
      color: theme.colors.verdeMain,
      fontWeight: '600',
    },
    checkIcon: {
      ...theme.typography.h3,
      color: theme.colors.verdeMain,
    },
  });

  return (
    <Modal
      visible={visible}
      transparent
      animationType="none"
      onRequestClose={onClose}
    >
      <Animated.View 
        style={[
          dynamicStyles.overlay,
          {
            opacity: fadeInAnimation.fadeAnim,
          }
        ]}
      >
        <TouchableOpacity 
          style={StyleSheet.absoluteFillObject} 
          activeOpacity={1} 
          onPress={onClose}
        />
        
        <Animated.View
          style={[
            dynamicStyles.modal,
            {
              transform: [{ translateY: slideUpAnimation.slideAnim }],
            }
          ]}
        >
          {/* Header */}
          <View style={dynamicStyles.header}>
            <Text style={dynamicStyles.title}>Selecionar idioma</Text>
            <TouchableOpacity 
              style={dynamicStyles.closeButton}
              onPress={onClose}
            >
              <Text style={dynamicStyles.closeButtonText}>✕</Text>
            </TouchableOpacity>
          </View>

          {/* Lista de idiomas */}
          <View style={dynamicStyles.languageList}>
            {supportedLanguages.map((language) => {
              const isSelected = language.code === currentLanguage;
              
              return (
                <TouchableOpacity
                  key={language.code}
                  style={[
                    dynamicStyles.languageItem,
                    isSelected && dynamicStyles.selectedLanguageItem,
                  ]}
                  onPress={() => handleLanguageSelect(language.code)}
                >
                  <Text style={dynamicStyles.languageFlag}>
                    {language.flag}
                  </Text>
                  <Text 
                    style={[
                      dynamicStyles.languageName,
                      isSelected && dynamicStyles.selectedLanguageName,
                    ]}
                  >
                    {language.name}
                  </Text>
                  {isSelected && (
                    <Text style={dynamicStyles.checkIcon}>✓</Text>
                  )}
                </TouchableOpacity>
              );
            })}
          </View>
        </Animated.View>
      </Animated.View>
    </Modal>
  );
}
