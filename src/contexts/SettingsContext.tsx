import React, { createContext, useContext, useState, useEffect } from 'react';

type Theme = 'light' | 'dark';
type Language = 'en' | 'hi';

interface SettingsContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
  en: {
    settings: 'Settings',
    mode: 'Appearance',
    light: 'Light Mode',
    dark: 'Dark Mode',
    language: 'Language',
    english: 'English',
    hindi: 'Hindi',
    personalInfo: 'Personal Information',
    name: 'Name',
    email: 'Email',
    support: 'Support',
    contactSupport: 'Contact Support via Email',
    logout: 'Logout',
    dashboard: 'Dashboard',
    vastuChakra: 'Vastu Chakra',
    aiAnalyzer: 'AI Analyzer',
    instantScan: 'Instant Scan',
    manualReport: 'Manual Report',
    assistant: 'Assistant',
    designGen: 'Design Generator',
    videoWalkthrough: 'Video Walkthrough',
    findConsultants: 'Find Consultants',
    liveConsultant: 'Live Consultant',
    save: 'Save',
    cancel: 'Cancel'
  },
  hi: {
    settings: 'सेटिंग्स',
    mode: 'दिखावट',
    light: 'लाइट मोड',
    dark: 'डार्क मोड',
    language: 'भाषा',
    english: 'अंग्रेज़ी',
    hindi: 'हिंदी',
    personalInfo: 'व्यक्तिगत जानकारी',
    name: 'नाम',
    email: 'ईमेल',
    support: 'सहायता',
    contactSupport: 'ईमेल द्वारा सहायता से संपर्क करें',
    logout: 'लॉग आउट',
    dashboard: 'डैशबोर्ड',
    vastuChakra: 'वास्तु चक्र',
    aiAnalyzer: 'एआई विश्लेषक',
    instantScan: 'त्वरित स्कैन',
    manualReport: 'मैनुअल रिपोर्ट',
    assistant: 'सहायक',
    designGen: 'डिज़ाइन जेनरेटर',
    videoWalkthrough: 'वीडियो वॉकथ्रू',
    findConsultants: 'सलाहकार खोजें',
    liveConsultant: 'लाइव सलाहकार',
    save: 'सहेजें',
    cancel: 'रद्द करें'
  }
};

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

export function SettingsProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem('theme');
    return (saved as Theme) || 'dark';
  });
  
  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem('language');
    return (saved as Language) || 'en';
  });

  useEffect(() => {
    localStorage.setItem('theme', theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('language', language);
  }, [language]);

  const t = (key: string) => {
    return translations[language][key] || key;
  };

  return (
    <SettingsContext.Provider value={{ theme, setTheme, language, setLanguage, t }}>
      {children}
    </SettingsContext.Provider>
  );
}

export const useSettings = () => {
  const context = useContext(SettingsContext);
  if (!context) throw new Error('useSettings must be used within SettingsProvider');
  return context;
};
