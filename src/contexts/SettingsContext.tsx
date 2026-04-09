import React, { createContext, useContext, useState, useEffect } from 'react';

interface SettingsContextType {
  theme: 'light' | 'dark';
  setTheme: (theme: 'light' | 'dark') => void;
  language: 'en' | 'hi';
  setLanguage: (lang: 'en' | 'hi') => void;
  t: (key: string) => string;
}

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

export function SettingsProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');
  const [language, setLanguage] = useState<'en' | 'hi'>('en');

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const t = (key: string) => {
    const translations: Record<string, Record<string, string>> = {
      en: {
        settings: 'Settings',
        mode: 'Mode',
        dark: 'Dark',
        light: 'Light',
        language: 'Language',
        english: 'English',
        hindi: 'Hindi',
        support: 'Support',
        contactSupport: 'Contact Support',
      },
      hi: {
        settings: 'सेटिंग्स',
        mode: 'मोड',
        dark: 'डार्क',
        light: 'लाइट',
        language: 'भाषा',
        english: 'अंग्रेज़ी',
        hindi: 'हिंदी',
        support: 'सहायता',
        contactSupport: 'सहायता से संपर्क करें',
      }
    };
    return translations[language]?.[key] || key;
  };

  return (
    <SettingsContext.Provider value={{ theme, setTheme, language, setLanguage, t }}>
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  const context = useContext(SettingsContext);
  if (context === undefined) {
    throw new Error('useSettings must be used within a SettingsProvider');
  }
  return context;
}
