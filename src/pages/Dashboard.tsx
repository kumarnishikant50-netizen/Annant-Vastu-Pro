import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { FileText, Calendar, ArrowRight, Activity, Wand2, Video, MapPin, PhoneCall, ShieldCheck, Award, Lock, Sparkles, Camera, MessageSquare, Compass, Zap, Star, Hand } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export default function Dashboard() {
  const [reports, setReports] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();

  useEffect(() => {
    // Firebase reports fetch removed
  }, [user]);

  const categories = [
    {
      title: "Core Vastu Tools",
      description: "Analyze and optimize your living spaces",
      features: [
        {
          title: 'Floor Plan Analyzer',
          description: 'Upload floor plans for detailed Astro-Vastu analysis.',
          icon: FileText,
          color: 'text-amber-500 dark:text-amber-400',
          bg: 'bg-amber-100 dark:bg-amber-500/10',
          link: '/analyzer',
          linkText: 'Analyze Plan'
        },
        {
          title: 'Instant Scan',
          description: 'Point your camera for real-time Astro-Vastu insights.',
          icon: Camera,
          color: 'text-emerald-500 dark:text-emerald-400',
          bg: 'bg-emerald-100 dark:bg-emerald-500/10',
          link: '/instant',
          linkText: 'Open Camera'
        },
        {
          title: 'Compass & Map',
          description: 'High-precision live compass and map overlay.',
          icon: Compass,
          color: 'text-cyan-500 dark:text-cyan-400',
          bg: 'bg-cyan-100 dark:bg-cyan-500/10',
          link: '/compass',
          linkText: 'Open Compass'
        },
        {
          title: 'Vastu Chakra',
          description: 'Interactive 9x9 grid for precise zone mapping.',
          icon: Compass,
          color: 'text-blue-500 dark:text-blue-400',
          bg: 'bg-blue-100 dark:bg-blue-500/10',
          link: '/chakra',
          linkText: 'Open Chakra'
        },
        {
          title: 'Appliance Placement',
          description: 'Find the best Vastu zones for any appliance.',
          icon: Zap,
          color: 'text-purple-500 dark:text-purple-400',
          bg: 'bg-purple-100 dark:bg-purple-500/10',
          link: '/appliances',
          linkText: 'Check Appliance'
        }
      ]
    },
    {
      title: "Astrology & Readings",
      description: "Discover your cosmic blueprint",
      features: [
        {
          title: 'Kundali Maker',
          description: 'Generate your Vedic Birth Chart and astrological insights.',
          icon: Star,
          color: 'text-yellow-500 dark:text-yellow-400',
          bg: 'bg-yellow-100 dark:bg-yellow-500/10',
          link: '/kundali',
          linkText: 'Create Kundali'
        },
        {
          title: 'Palm Reader',
          description: 'Upload a photo of your palm for an instant Chiromancy reading.',
          icon: Hand,
          color: 'text-pink-500 dark:text-pink-400',
          bg: 'bg-pink-100 dark:bg-pink-500/10',
          link: '/palm-reader',
          linkText: 'Read Palm'
        }
      ]
    }
  ];

  return (
    <div className="space-y-8 pb-6">
      {/* Welcome Header */}
      <header className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-amber-500/10 to-orange-500/5 border border-amber-500/20 p-6">
        <div className="relative z-10">
          <h1 className="text-2xl font-serif font-medium text-zinc-900 dark:text-amber-50 mb-2">
            Welcome, {user?.displayName?.split(' ')[0] || 'Seeker'}
          </h1>
          <p className="text-zinc-600 dark:text-zinc-400 text-sm mb-6">
            Your personal cosmic energy dashboard. Explore Vastu principles, generate astrological charts, and harmonize your space.
          </p>
          
          <div className="flex flex-col gap-3">
            <Link to="/assistant" className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-amber-500 text-zinc-950 font-medium rounded-xl hover:bg-amber-400 transition-colors shadow-lg shadow-amber-500/20 w-full">
              <MessageSquare className="w-5 h-5" />
              Chat with AI Assistant
            </Link>
            <Link to="/report" className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 font-medium rounded-xl hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors border border-zinc-200 dark:border-zinc-800 w-full">
              <FileText className="w-5 h-5" />
              Create Manual Report
            </Link>
          </div>
        </div>
        
        {/* Decorative elements */}
        <div className="absolute right-0 top-0 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none" />
        <div className="absolute right-40 bottom-0 w-40 h-40 bg-orange-500/10 rounded-full blur-2xl -mb-10 pointer-events-none" />
      </header>

      {/* Feature Categories */}
      <div className="space-y-8">
        {categories.map((category, catIdx) => (
          <div key={catIdx}>
            <div className="mb-4">
              <h2 className="text-xl font-serif text-zinc-900 dark:text-zinc-100">{category.title}</h2>
              <p className="text-zinc-500 dark:text-zinc-400 text-xs mt-1">{category.description}</p>
            </div>
            
            <div className="grid grid-cols-2 gap-3">
              {category.features.map((feature, index) => (
                <motion.div 
                  key={index}
                  whileHover={{ y: -2 }}
                  className="bg-white dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 p-4 rounded-2xl shadow-sm hover:shadow-md transition-all flex flex-col h-full group"
                >
                  <div className={`w-10 h-10 rounded-xl ${feature.bg} flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
                    <feature.icon className={`w-5 h-5 ${feature.color}`} />
                  </div>
                  <h3 className="text-sm font-medium text-zinc-900 dark:text-zinc-100 mb-1 leading-tight">{feature.title}</h3>
                  <p className="text-zinc-500 dark:text-zinc-400 text-[10px] flex-grow leading-relaxed line-clamp-2 mb-3">{feature.description}</p>
                  <Link to={feature.link} className={`mt-auto inline-flex items-center ${feature.color} text-[10px] font-medium group-hover:underline underline-offset-4`}>
                    {feature.linkText} <ArrowRight className="w-3 h-3 ml-1 transition-transform group-hover:translate-x-1" />
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Trust & Security Section */}
      <div className="mt-12 pt-8 border-t border-zinc-200 dark:border-zinc-800/50">
        <div className="text-center mb-6">
          <h2 className="text-xl font-serif text-zinc-900 dark:text-amber-50 mb-2">Why Trust Annant Vastu Pro?</h2>
        </div>
        
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-white dark:bg-zinc-900/30 border border-zinc-200 dark:border-zinc-800/50 p-4 rounded-2xl text-center shadow-sm">
            <div className="w-10 h-10 mx-auto rounded-full bg-emerald-100 dark:bg-emerald-500/10 flex items-center justify-center mb-3">
              <ShieldCheck className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            </div>
            <h4 className="text-zinc-900 dark:text-zinc-100 font-medium mb-1 text-xs">100% Secure</h4>
          </div>
          
          <div className="bg-white dark:bg-zinc-900/30 border border-zinc-200 dark:border-zinc-800/50 p-4 rounded-2xl text-center shadow-sm">
            <div className="w-10 h-10 mx-auto rounded-full bg-amber-100 dark:bg-amber-500/10 flex items-center justify-center mb-3">
              <Award className="w-5 h-5 text-amber-600 dark:text-amber-400" />
            </div>
            <h4 className="text-zinc-900 dark:text-zinc-100 font-medium mb-1 text-xs">Authentic</h4>
          </div>
          
          <div className="bg-white dark:bg-zinc-900/30 border border-zinc-200 dark:border-zinc-800/50 p-4 rounded-2xl text-center shadow-sm">
            <div className="w-10 h-10 mx-auto rounded-full bg-blue-100 dark:bg-blue-500/10 flex items-center justify-center mb-3">
              <Sparkles className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            </div>
            <h4 className="text-zinc-900 dark:text-zinc-100 font-medium mb-1 text-xs">Advanced AI</h4>
          </div>
          
          <div className="bg-white dark:bg-zinc-900/30 border border-zinc-200 dark:border-zinc-800/50 p-4 rounded-2xl text-center shadow-sm">
            <div className="w-10 h-10 mx-auto rounded-full bg-rose-100 dark:bg-rose-500/10 flex items-center justify-center mb-3">
              <Lock className="w-5 h-5 text-rose-600 dark:text-rose-400" />
            </div>
            <h4 className="text-zinc-900 dark:text-zinc-100 font-medium mb-1 text-xs">Encrypted</h4>
          </div>
        </div>
      </div>
    </div>
  );
}
