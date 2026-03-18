import React from 'react';
import { useSettings } from '../contexts/SettingsContext';
import { useNavigate, Link } from 'react-router-dom';
import { Moon, Sun, Globe, LifeBuoy, ChevronRight, ArrowLeft } from 'lucide-react';
import { motion } from 'motion/react';
import clsx from 'clsx';

export default function Settings() {
  const { theme, setTheme, language, setLanguage, t } = useSettings();
  const navigate = useNavigate();

  const handleSupportClick = () => {
    window.location.href = 'mailto:support@annantvastu.com?subject=Support Request';
  };

  return (
    <div className="max-w-3xl mx-auto pb-10">
      <div className="mb-8">
        <Link to="/" className="inline-flex items-center text-sm text-zinc-400 hover:text-amber-500 transition-colors mb-4">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Dashboard
        </Link>
        <h1 className="text-3xl font-serif text-zinc-900 dark:text-amber-50 mb-2">{t('settings')}</h1>
        <p className="text-zinc-500 dark:text-zinc-400">Manage your preferences and app settings.</p>
      </div>

      <div className="space-y-6">
        {/* Preferences */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl overflow-hidden shadow-sm"
        >
          <div className="p-4 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 flex items-center gap-2">
            <Globe className="w-5 h-5 text-amber-500" />
            <h2 className="font-medium text-zinc-900 dark:text-zinc-100">Preferences</h2>
          </div>
          <div className="divide-y divide-zinc-200 dark:divide-zinc-800">
            {/* Mode Toggle */}
            <div className="p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center">
                  {theme === 'dark' ? <Moon className="w-5 h-5 text-zinc-400" /> : <Sun className="w-5 h-5 text-zinc-600" />}
                </div>
                <div>
                  <div className="font-medium text-zinc-900 dark:text-zinc-100">{t('mode')}</div>
                  <div className="text-sm text-zinc-500 dark:text-zinc-400">{theme === 'dark' ? t('dark') : t('light')}</div>
                </div>
              </div>
              <div className="flex bg-zinc-100 dark:bg-zinc-800 rounded-lg p-1">
                <button
                  onClick={() => setTheme('light')}
                  className={clsx(
                    "px-4 py-2 rounded-md text-sm font-medium transition-all",
                    theme === 'light' ? "bg-white text-zinc-900 shadow-sm" : "text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300"
                  )}
                >
                  {t('light')}
                </button>
                <button
                  onClick={() => setTheme('dark')}
                  className={clsx(
                    "px-4 py-2 rounded-md text-sm font-medium transition-all",
                    theme === 'dark' ? "bg-zinc-600 text-white shadow-sm" : "text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300"
                  )}
                >
                  {t('dark')}
                </button>
              </div>
            </div>

            {/* Language Toggle */}
            <div className="p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center">
                  <Globe className="w-5 h-5 text-zinc-600 dark:text-zinc-400" />
                </div>
                <div>
                  <div className="font-medium text-zinc-900 dark:text-zinc-100">{t('language')}</div>
                  <div className="text-sm text-zinc-500 dark:text-zinc-400">{language === 'en' ? t('english') : t('hindi')}</div>
                </div>
              </div>
              <div className="flex bg-zinc-100 dark:bg-zinc-800 rounded-lg p-1">
                <button
                  onClick={() => setLanguage('en')}
                  className={clsx(
                    "px-4 py-2 rounded-md text-sm font-medium transition-all",
                    language === 'en' ? "bg-white dark:bg-zinc-600 text-zinc-900 dark:text-white shadow-sm" : "text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300"
                  )}
                >
                  EN
                </button>
                <button
                  onClick={() => setLanguage('hi')}
                  className={clsx(
                    "px-4 py-2 rounded-md text-sm font-medium transition-all",
                    language === 'hi' ? "bg-white dark:bg-zinc-600 text-zinc-900 dark:text-white shadow-sm" : "text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300"
                  )}
                >
                  HI
                </button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Support & Actions */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl overflow-hidden shadow-sm"
        >
          <div className="divide-y divide-zinc-200 dark:divide-zinc-800">
            <button 
              onClick={handleSupportClick}
              className="w-full p-4 flex items-center justify-between hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors text-left"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-blue-50 dark:bg-blue-500/10 flex items-center justify-center">
                  <LifeBuoy className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                </div>
                <div>
                  <div className="font-medium text-zinc-900 dark:text-zinc-100">{t('support')}</div>
                  <div className="text-sm text-zinc-500 dark:text-zinc-400">{t('contactSupport')}</div>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-zinc-400" />
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
