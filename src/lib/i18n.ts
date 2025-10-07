// src/lib/i18n.ts
export type SupportedLanguage = 'pt' | 'en' | 'es' | 'fr';

export interface LanguageOption {
  code: SupportedLanguage;
  name: string;
  flag: string;
}

export const supportedLanguages: LanguageOption[] = [
  { code: 'pt', name: 'Português', flag: '🇧🇷' },
  { code: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'es', name: 'Español', flag: '🇪🇸' },
  { code: 'fr', name: 'Français', flag: '🇫🇷' },
];

export const translations = {
  pt: {
    welcome: {
      title: 'Chega de conversas complicadas para cobrar amigos',
      connectGoogle: 'Conectar com Google',
      connectApple: 'Conectar com Apple',
      createAccount: 'Criar conta',
      or: 'ou',
      termsText: 'Ao criar uma conta, você concorda com nossos',
      termsOfUse: 'Termos de Uso',
      and: 'e',
      privacyPolicy: 'Política de Privacidade',
      haveAccount: 'Possui uma conta?',
      login: 'Entrar na conta',
    },
  },
  en: {
    welcome: {
      title: 'Stop complicated conversations to charge friends',
      connectGoogle: 'Connect with Google',
      connectApple: 'Connect with Apple',
      createAccount: 'Create account',
      or: 'or',
      termsText: 'By creating an account, you agree to our',
      termsOfUse: 'Terms of Use',
      and: 'and',
      privacyPolicy: 'Privacy Policy',
      haveAccount: 'Have an account?',
      login: 'Log in',
    },
  },
  es: {
    welcome: {
      title: 'Deja de lado las conversaciones complicadas para cobrar a amigos',
      connectGoogle: 'Conectar con Google',
      connectApple: 'Conectar con Apple',
      createAccount: 'Crear cuenta',
      or: 'o',
      termsText: 'Al crear una cuenta, aceptas nuestros',
      termsOfUse: 'Términos de Uso',
      and: 'y',
      privacyPolicy: 'Política de Privacidad',
      haveAccount: '¿Tienes una cuenta?',
      login: 'Iniciar sesión',
    },
  },
  fr: {
    welcome: {
      title: 'Arrêtez les conversations compliquées pour facturer les amis',
      connectGoogle: 'Se connecter avec Google',
      connectApple: 'Se connecter avec Apple',
      createAccount: 'Créer un compte',
      or: 'ou',
      termsText: 'En créant un compte, vous acceptez nos',
      termsOfUse: 'Conditions d\'utilisation',
      and: 'et',
      privacyPolicy: 'Politique de confidentialité',
      haveAccount: 'Vous avez un compte ?',
      login: 'Se connecter',
    },
  },
};

export type TranslationKey = keyof typeof translations.pt;
export type TranslationPath = keyof typeof translations.pt.welcome;
