import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { useSettings } from '../contexts/SettingsContext';
import { Compass, LayoutDashboard, Upload, FileText, Camera, MessageSquare, Settings as SettingsIcon } from 'lucide-react';
import { motion } from 'motion/react';
import clsx from 'clsx';

export default function Layout() {
  const { t } = useSettings();
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { path: '/', label: t('dashboard'), icon: LayoutDashboard },
    { path: '/chakra', label: t('vastuChakra'), icon: Compass },
    { path: '/analyzer', label: t('aiAnalyzer'), icon: Upload },
    { path: '/instant', label: t('instantScan'), icon: Camera },
    { path: '/report', label: t('manualReport'), icon: FileText },
    { path: '/assistant', label: t('assistant'), icon: MessageSquare },
  ];

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 font-sans selection:bg-amber-500/30 print:bg-white print:text-black transition-colors duration-300">
      {/* Premium Cosmic Background Effect */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden print:hidden">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-amber-600/5 dark:bg-amber-600/10 blur-[120px]" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-indigo-600/5 dark:bg-indigo-600/10 blur-[120px]" />
      </div>

      {/* Navigation Bar */}
      <nav className="relative z-10 border-b border-zinc-200 dark:border-zinc-800/50 bg-white/80 dark:bg-zinc-950/50 backdrop-blur-md sticky top-0 print:hidden transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center shadow-[0_0_15px_rgba(245,158,11,0.3)]">
                <Compass className="w-5 h-5 text-zinc-950" />
              </div>
              <span className="font-serif text-xl tracking-wide text-zinc-900 dark:text-amber-50">Annant Vastu Pro 1</span>
            </div>

            <div className="flex items-center gap-4">
              <Link
                to="/settings"
                className="p-2 text-zinc-500 hover:text-amber-500 dark:text-zinc-400 dark:hover:text-amber-400 transition-colors rounded-md hover:bg-zinc-100 dark:hover:bg-zinc-800/50"
                title={t('settings')}
              >
                <SettingsIcon className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-28">
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3 }}
        >
          <Outlet />
        </motion.div>
      </main>
      
      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white/90 dark:bg-zinc-950/90 backdrop-blur-xl border-t border-zinc-200 dark:border-zinc-800 z-50 pb-safe print:hidden transition-colors duration-300">
        <div className="max-w-3xl mx-auto flex justify-between px-2 sm:px-6 py-3">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={clsx(
                  "flex flex-col items-center gap-1.5 p-2 rounded-xl transition-all flex-1",
                  isActive 
                    ? "text-amber-500 dark:text-amber-400 bg-amber-50 dark:bg-amber-500/10" 
                    : "text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800/50"
                )}
              >
                <Icon className={clsx("w-5 h-5 sm:w-6 sm:h-6", isActive && "fill-amber-500/20")} />
                <span className="text-[10px] sm:text-xs font-medium whitespace-nowrap">{item.label}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
