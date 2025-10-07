import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Alert,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path } from 'react-native-svg';
import { useTheme } from '@/styles/ThemeProvider';
import { useLanguage } from '@/hooks/useLanguage';
import { useAuth } from '@/providers/AuthProvider';
import { theme } from '@/styles/theme';
import LanguageModal from './modals/LanguageModal';

// Componente do ícone do Google
const GoogleIcon = ({ size = 20 }: { size?: number }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24">
    <Path
      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      fill="#4285F4"
    />
    <Path
      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      fill="#34A853"
    />
    <Path
      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      fill="#FBBC05"
    />
    <Path
      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      fill="#EA4335"
    />
  </Svg>
);

interface WelcomeScreenProps {
  onGoogleLogin: () => void;
  onCreateAccount: () => void;
  onLogin: () => void;
}

export default function WelcomeScreen({
  onGoogleLogin,
  onCreateAccount,
  onLogin,
}: WelcomeScreenProps) {
  const { palette } = useTheme();
  const { t, getCurrentLanguageOption, changeLanguage, isLoading: languageLoading } = useLanguage();
  const { login } = useAuth();
  const [showLanguageSelector, setShowLanguageSelector] = useState(false);
  const insets = useSafeAreaInsets();
  



  const handleGoogleLogin = async () => {
    try {
      // Simular login com Google
      const mockUser = {
        id: '1',
        name: 'Usuário Google',
        email: 'usuario@google.com',
        avatar: 'https://via.placeholder.com/100',
      };
      await login(mockUser);
      onGoogleLogin();
    } catch {
      Alert.alert('Erro', 'Falha no login com Google');
    }
  };


  const handleCreateAccount = () => {
    Alert.alert('Criar Conta', 'Funcionalidade será implementada');
    onCreateAccount();
  };

  const handleLogin = () => {
    Alert.alert('Login', 'Funcionalidade será implementada');
    onLogin();
  };

  // Função para mudança instantânea de idioma
  const handleLanguageChange = async (languageCode: string) => {
    // Salva no AsyncStorage
    await changeLanguage(languageCode as any);
  };


  const currentLanguageOption = getCurrentLanguageOption();

  const dynamicStyles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: palette.background,
      paddingHorizontal: theme.spacing(4),
      paddingTop: insets.top + theme.spacing(4), // Safe area + padding
      paddingBottom: insets.bottom + theme.spacing(4), // Safe area + padding
    },
    header: {
      flexDirection: 'row',
      justifyContent: 'flex-end',
      alignItems: 'center',
      marginBottom: theme.spacing(8),
    },
    languageSelector: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: theme.spacing(2),
      paddingVertical: theme.spacing(1),
      borderRadius: theme.radius.sm,
      backgroundColor: palette.surface,
    },
    languageText: {
      ...theme.typography.small,
      color: palette.text,
      marginLeft: theme.spacing(1),
    },
    logoContainer: {
      alignItems: 'center',
      marginBottom: theme.spacing(8),
    },
    logo: {
      width: 80,
      height: 80,
      marginBottom: theme.spacing(4),
    },
    title: {
      ...theme.typography.h1,
      color: palette.text,
      textAlign: 'center',
      marginBottom: theme.spacing(6),
    },
    socialButtonsContainer: {
      marginBottom: theme.spacing(4),
    },
    socialButton: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: palette.surface,
      paddingVertical: theme.spacing(3),
      paddingHorizontal: theme.spacing(4),
      borderRadius: theme.radius.md,
      marginBottom: theme.spacing(3),
      borderWidth: 1,
      borderColor: palette.surfaceDivider,
      gap: theme.spacing(2), // Espaçamento consistente entre ícone e texto
    },
    socialButtonText: {
      ...theme.typography.button,
      color: palette.text,
    },
    separator: {
      flexDirection: 'row',
      alignItems: 'center',
      marginVertical: theme.spacing(4),
    },
    separatorLine: {
      flex: 1,
      height: 1,
      backgroundColor: palette.surfaceDivider,
    },
    separatorText: {
      ...theme.typography.small,
      color: palette.textSecondary,
      marginHorizontal: theme.spacing(3),
    },
    createAccountButton: {
      backgroundColor: theme.colors.verdeMain,
      paddingVertical: theme.spacing(3),
      paddingHorizontal: theme.spacing(4),
      borderRadius: theme.radius.md,
      alignItems: 'center',
      marginBottom: theme.spacing(6),
    },
    createAccountButtonText: {
      ...theme.typography.button,
      color: '#FFFFFF',
    },
    termsContainer: {
      marginBottom: theme.spacing(4),
    },
    termsText: {
      ...theme.typography.small,
      color: palette.textSecondary,
      textAlign: 'left',
      lineHeight: 20,
    },
    termsLink: {
      color: theme.colors.verdeMain,
    },
    loginContainer: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    loginText: {
      ...theme.typography.small,
      color: palette.textSecondary,
    },
    loginLink: {
      ...theme.typography.small,
      color: theme.colors.verdeMain,
      marginLeft: theme.spacing(1),
    },
  });

  // Mostrar loading enquanto idioma está carregando
  if (languageLoading) {
    return (
      <View style={dynamicStyles.container}>
        <View style={dynamicStyles.logoContainer}>
          <Image
            source={require('../../assets/icon.png')}
            style={dynamicStyles.logo}
            resizeMode="contain"
          />
        </View>
      </View>
    );
  }

  return (
    <View style={dynamicStyles.container}>
      {/* Header com seletor de idioma */}
      <View style={dynamicStyles.header}>
        <TouchableOpacity
          style={dynamicStyles.languageSelector}
          onPress={() => setShowLanguageSelector(!showLanguageSelector)}
        >
          <Text style={dynamicStyles.languageText}>{currentLanguageOption.flag}</Text>
          <Text style={dynamicStyles.languageText}>▼</Text>
        </TouchableOpacity>
      </View>

      {/* Logo */}
      <View style={dynamicStyles.logoContainer}>
        <Image
          source={require('../../assets/icon.png')}
          style={dynamicStyles.logo}
          resizeMode="contain"
        />
      </View>

      {/* Título */}
      <Text style={dynamicStyles.title}>{t('welcome.title')}</Text>

      {/* Botões de login social */}
      <View style={dynamicStyles.socialButtonsContainer}>
        <TouchableOpacity style={dynamicStyles.socialButton} onPress={handleGoogleLogin}>
          <GoogleIcon size={20} />
          <Text style={dynamicStyles.socialButtonText}>{t('welcome.connectGoogle')}</Text>
        </TouchableOpacity>

        {/* Apple Login - desabilitado para MVP */}
        {/* TODO: Implementar Apple Login no futuro */}
      </View>

      {/* Separador */}
      <View style={dynamicStyles.separator}>
        <View style={dynamicStyles.separatorLine} />
        <Text style={dynamicStyles.separatorText}>{t('welcome.or')}</Text>
        <View style={dynamicStyles.separatorLine} />
      </View>

      {/* Botão criar conta */}
      <TouchableOpacity style={dynamicStyles.createAccountButton} onPress={handleCreateAccount}>
        <Text style={dynamicStyles.createAccountButtonText}>{t('welcome.createAccount')}</Text>
      </TouchableOpacity>

      {/* Termos e privacidade */}
      <View style={dynamicStyles.termsContainer}>
        <Text style={dynamicStyles.termsText}>
          {t('welcome.termsText')}{' '}
          <Text style={dynamicStyles.termsLink}>{t('welcome.termsOfUse')}</Text>
          {' '}{t('welcome.and')}{' '}
          <Text style={dynamicStyles.termsLink}>{t('welcome.privacyPolicy')}</Text>
          .
        </Text>
      </View>

      {/* Link para login */}
      <View style={dynamicStyles.loginContainer}>
        <Text style={dynamicStyles.loginText}>{t('welcome.haveAccount')}</Text>
        <TouchableOpacity onPress={handleLogin}>
          <Text style={dynamicStyles.loginLink}>{t('welcome.login')}</Text>
        </TouchableOpacity>
      </View>

      {/* Modal de seleção de idioma */}
      <LanguageModal
        visible={showLanguageSelector}
        onClose={() => setShowLanguageSelector(false)}
        onLanguageChange={handleLanguageChange}
      />
    </View>
  );
}
