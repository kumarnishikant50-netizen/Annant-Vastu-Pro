import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { useSettings } from '../contexts/SettingsContext';
import { useAuth } from '../contexts/AuthContext';
import { Compass, LayoutDashboard, Upload, FileText, Camera, MessageSquare, Settings as SettingsIcon, LogIn, LogOut, Zap, Star, Hand, Menu, X, Grid } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import clsx from 'clsx';
import { useState } from 'react';

export default function Layout() {
  const { t } = useSettings();
  const { user, signIn, signOut } = useAuth();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const bottomNavItems = [
    { path: '/', label: 'Home', icon: LayoutDashboard },
    { path: '/compass', label: 'Compass', icon: Compass },
    { path: '/instant', label: 'Scan', icon: Camera },
    { path: '/assistant', label: 'Chat', icon: MessageSquare },
  ];

  const allTools = [
    { path: '/analyzer', label: 'Floor Plan', icon: Upload },
    { path: '/chakra', label: 'Vastu Chakra', icon: Compass },
    { path: '/appliances', label: 'Appliances', icon: Zap },
    { path: '/report', label: 'Manual Report', icon: FileText },
    { path: '/kundali', label: 'Kundali Maker', icon: Star },
    { path: '/palm-reader', label: 'Palm Reader', icon: Hand },
  ];

  return (
    <div className="min-h-screen bg-zinc-200 dark:bg-zinc-950 flex justify-center selection:bg-amber-500/30 transition-colors duration-300">
      {/* Mobile App Container */}
      <div className="w-full max-w-md bg-zinc-50 dark:bg-[#09090b] min-h-screen relative shadow-2xl flex flex-col overflow-hidden border-x border-zinc-300 dark:border-zinc-900">
        
        {/* Premium Cosmic Background Effect */}
        <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden print:hidden">
          <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-amber-600/5 dark:bg-amber-600/10 blur-[120px]" />
          <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-indigo-600/5 dark:bg-indigo-600/10 blur-[120px]" />
        </div>

        {/* App Header */}
        <header className="sticky top-0 z-40 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-xl border-b border-zinc-200 dark:border-zinc-800/50 px-4 h-16 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center shadow-sm">
              <Compass className="w-5 h-5 text-zinc-950" />
            </div>
            <span className="font-serif text-lg tracking-wide text-zinc-900 dark:text-amber-50">Annant Vastu</span>
          </div>
          <div className="flex items-center gap-2">
            <Link to="/settings" className="p-2 text-zinc-500 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-full transition-colors">
              <SettingsIcon className="w-5 h-5" />
            </Link>
            {user ? (
              <button onClick={signOut} className="w-8 h-8 rounded-full overflow-hidden border border-zinc-200 dark:border-zinc-800 shadow-sm">
                {user.photoURL ? (
                  <img src={user.photoURL} alt="User" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                ) : (
                  <div className="w-full h-full bg-amber-500/20 flex items-center justify-center text-amber-500 font-medium text-sm">
                    {user.displayName?.charAt(0) || user.email?.charAt(0) || 'U'}
                  </div>
                )}
              </button>
            ) : (
              <button onClick={signIn} className="p-2 text-amber-500 hover:bg-amber-50 dark:hover:bg-amber-500/10 rounded-full transition-colors">
                <LogIn className="w-5 h-5" />
              </button>
            )}
          </div>
        </header>

        {/* Main Content Scrollable Area */}
        <main className="flex-1 overflow-y-auto custom-scrollbar relative z-10 pb-24">
          <div className="p-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={location.pathname}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2 }}
              >
                <Outlet />
              </motion.div>
            </AnimatePresence>
          </div>
        </main>

        {/* Bottom Navigation Bar */}
        <nav className="absolute bottom-0 w-full bg-white/90 dark:bg-zinc-950/90 backdrop-blur-xl border-t border-zinc-200 dark:border-zinc-800 z-50 pb-safe shrink-0">
          <div className="flex justify-around items-center px-2 py-2">
            {bottomNavItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={clsx(
                    "flex flex-col items-center gap-1 p-2 rounded-xl transition-all flex-1",
                    isActive 
                      ? "text-amber-500 dark:text-amber-400" 
                      : "text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300"
                  )}
                >
                  <div className={clsx("p-1.5 rounded-lg transition-colors", isActive && "bg-amber-500/10")}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-medium whitespace-nowrap">{item.label}</span>
                </Link>
              );
            })}
            {/* Menu Button */}
            <button
              onClick={() => setIsMenuOpen(true)}
              className={clsx(
                "flex flex-col items-center gap-1 p-2 rounded-xl transition-all flex-1 text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300"
              )}
            >
              <div className="p-1.5 rounded-lg transition-colors">
                <Grid className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-medium whitespace-nowrap">Apps</span>
            </button>
          </div>
        </nav>

        {/* Apps Menu Overlay */}
        <AnimatePresence>
          {isMenuOpen && (
            <>
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsMenuOpen(false)}
                className="absolute inset-0 bg-black/60 backdrop-blur-sm z-50"
              />
              <motion.div 
                initial={{ y: '100%' }}
                animate={{ y: 0 }}
                exit={{ y: '100%' }}
                transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                className="absolute bottom-0 left-0 right-0 bg-white dark:bg-zinc-950 rounded-t-3xl shadow-2xl z-50 flex flex-col max-h-[80vh]"
              >
                <div className="p-4 flex justify-between items-center border-b border-zinc-200 dark:border-zinc-800">
                  <span className="font-serif text-lg text-zinc-900 dark:text-amber-50">All Tools</span>
                  <button 
                    onClick={() => setIsMenuOpen(false)}
                    className="p-2 text-zinc-500 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-full bg-zinc-100 dark:bg-zinc-900"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
                
                <div className="overflow-y-auto p-4 grid grid-cols-3 gap-4">
                  {allTools.map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.path}
                        to={item.path}
                        onClick={() => setIsMenuOpen(false)}
                        className="flex flex-col items-center gap-2 p-3 rounded-2xl hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors text-center group"
                      >
                        <div className="w-12 h-12 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center group-hover:bg-amber-100 dark:group-hover:bg-amber-500/20 transition-colors shadow-sm">
                          <Icon className="w-6 h-6 text-zinc-600 dark:text-zinc-400 group-hover:text-amber-500 dark:group-hover:text-amber-400" />
                        </div>
                        <span className="text-xs font-medium text-zinc-700 dark:text-zinc-300">{item.label}</span>
                      </Link>
                    );
                  })}
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
