// src/hooks/useLanguage.ts
import { useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { 
  SupportedLanguage, 
  supportedLanguages, 
  translations, 
  LanguageOption 
} from '@/lib/i18n';

const LANGUAGE_STORAGE_KEY = '@SplitPay:language';

export function useLanguage() {
  const [currentLanguage, setCurrentLanguage] = useState<SupportedLanguage>('pt');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadSavedLanguage();
  }, []);

  const loadSavedLanguage = async () => {
    try {
      const savedLanguage = await AsyncStorage.getItem(LANGUAGE_STORAGE_KEY);
      if (savedLanguage && supportedLanguages.some(lang => lang.code === savedLanguage)) {
        setCurrentLanguage(savedLanguage as SupportedLanguage);
      }
    } catch {
      // Erro ao carregar idioma salvo
    } finally {
      setIsLoading(false);
    }
  };

  const changeLanguage = async (language: SupportedLanguage) => {
    try {
      setCurrentLanguage(language);
      await AsyncStorage.setItem(LANGUAGE_STORAGE_KEY, language);
    } catch {
      // Erro ao salvar idioma
    }
  };

  const getCurrentLanguageOption = (): LanguageOption => {
    return supportedLanguages.find(lang => lang.code === currentLanguage) || supportedLanguages[0];
  };

  const t = (key: string) => {
    const keys = key.split('.');
    let value: any = translations[currentLanguage];
    
    for (const k of keys) {
      value = value?.[k];
    }
    
    return value || key;
  };

  return {
    currentLanguage,
    changeLanguage,
    getCurrentLanguageOption,
    supportedLanguages,
    isLoading,
    t,
  };
}
