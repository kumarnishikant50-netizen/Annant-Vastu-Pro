import { useEffect, useState } from 'react';
import { db } from '../firebase';
import { collection, query, getDocs, orderBy, limit } from 'firebase/firestore';
import { motion } from 'motion/react';
import { FileText, Calendar, ArrowRight, Activity, Wand2, Video, MapPin, PhoneCall, ShieldCheck, Award, Lock, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  const [reports, setReports] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchReports = async () => {
      try {
        const q = query(
          collection(db, 'reports'),
          orderBy('createdAt', 'desc'),
          limit(10)
        );
        const querySnapshot = await getDocs(q);
        const fetchedReports = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        setReports(fetchedReports);
      } catch (error) {
        console.error("Error fetching reports", error);
      } finally {
        setLoading(false);
      }
    };

    fetchReports();
  }, []);

  const features = [
    {
      title: 'Energy Balance',
      description: 'Analyze your space to calculate harmony.',
      icon: Activity,
      color: 'text-amber-400',
      bg: 'bg-amber-500/10',
      link: '/analyzer',
      linkText: 'Start Analysis'
    }
  ];

  return (
    <div className="space-y-12">
      <header className="mb-10">
        <h1 className="text-4xl font-serif font-medium text-amber-50 mb-2">
          Welcome, Seeker
        </h1>
        <p className="text-zinc-400">Your cosmic energy dashboard</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((feature, index) => (
          <motion.div 
            key={index}
            whileHover={{ y: -5 }}
            className="bg-zinc-900/50 border border-zinc-800 p-6 rounded-2xl backdrop-blur-sm flex flex-col h-full"
          >
            <div className={`w-12 h-12 rounded-full ${feature.bg} flex items-center justify-center mb-4`}>
              <feature.icon className={`w-6 h-6 ${feature.color}`} />
            </div>
            <h3 className="text-xl font-medium text-zinc-100 mb-1">{feature.title}</h3>
            <p className="text-zinc-400 text-sm flex-grow">{feature.description}</p>
            <Link to={feature.link} className={`mt-4 inline-flex items-center ${feature.color} text-sm font-medium hover:opacity-80 transition-opacity`}>
              {feature.linkText} <ArrowRight className="w-4 h-4 ml-1" />
            </Link>
          </motion.div>
        ))}
        
        <motion.div 
          whileHover={{ y: -5 }}
          className="bg-zinc-900/50 border border-zinc-800 p-6 rounded-2xl backdrop-blur-sm flex flex-col h-full"
        >
          <div className="w-12 h-12 rounded-full bg-indigo-500/10 flex items-center justify-center mb-4">
            <FileText className="w-6 h-6 text-indigo-400" />
          </div>
          <h3 className="text-xl font-medium text-zinc-100 mb-1">Total Reports</h3>
          <p className="text-3xl font-serif text-zinc-100 mt-2">{reports.length}</p>
        </motion.div>
      </div>

      {/* Trust & Security Section */}
      <div className="mt-16 pt-12 border-t border-zinc-800/50">
        <div className="text-center mb-10">
          <h2 className="text-2xl font-serif text-amber-50 mb-3">Why Trust Annant Vastu Pro 1?</h2>
          <p className="text-zinc-400 max-w-2xl mx-auto text-sm">
            We combine ancient architectural wisdom with state-of-the-art artificial intelligence to provide secure, accurate, and actionable insights.
          </p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-zinc-900/30 border border-zinc-800/50 p-5 rounded-2xl text-center">
            <div className="w-10 h-10 mx-auto rounded-full bg-emerald-500/10 flex items-center justify-center mb-3">
              <ShieldCheck className="w-5 h-5 text-emerald-400" />
            </div>
            <h4 className="text-zinc-100 font-medium mb-1 text-sm">100% Secure & Private</h4>
            <p className="text-zinc-500 text-xs">Your floor plans and videos are processed securely and never shared with third parties.</p>
          </div>
          
          <div className="bg-zinc-900/30 border border-zinc-800/50 p-5 rounded-2xl text-center">
            <div className="w-10 h-10 mx-auto rounded-full bg-amber-500/10 flex items-center justify-center mb-3">
              <Award className="w-5 h-5 text-amber-400" />
            </div>
            <h4 className="text-zinc-100 font-medium mb-1 text-sm">Authentic Principles</h4>
            <p className="text-zinc-500 text-xs">Our AI is trained on classical Vastu Shastra texts to ensure traditional accuracy.</p>
          </div>
          
          <div className="bg-zinc-900/30 border border-zinc-800/50 p-5 rounded-2xl text-center">
            <div className="w-10 h-10 mx-auto rounded-full bg-blue-500/10 flex items-center justify-center mb-3">
              <Sparkles className="w-5 h-5 text-blue-400" />
            </div>
            <h4 className="text-zinc-100 font-medium mb-1 text-sm">Advanced Gemini AI</h4>
            <p className="text-zinc-500 text-xs">Powered by Google's latest multimodal AI for unparalleled image and video understanding.</p>
          </div>
          
          <div className="bg-zinc-900/30 border border-zinc-800/50 p-5 rounded-2xl text-center">
            <div className="w-10 h-10 mx-auto rounded-full bg-rose-500/10 flex items-center justify-center mb-3">
              <Lock className="w-5 h-5 text-rose-400" />
            </div>
            <h4 className="text-zinc-100 font-medium mb-1 text-sm">Enterprise Security</h4>
            <p className="text-zinc-500 text-xs">Protected by Google Cloud infrastructure with enterprise-grade encryption.</p>
          </div>
        </div>
      </div>

      <div className="mt-12">
        <h2 className="text-2xl font-serif text-amber-50 mb-6">Recent Analyses</h2>
        
        {loading ? (
          <div className="flex justify-center py-12">
            <div className="w-8 h-8 border-2 border-amber-500 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : reports.length > 0 ? (
          <div className="space-y-4">
            {reports.map((report) => (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                key={report.id}
                className="bg-zinc-900/40 border border-zinc-800 p-5 rounded-xl hover:bg-zinc-800/50 transition-colors flex flex-col sm:flex-row justify-between sm:items-center gap-4"
              >
                <div>
                  <h4 className="text-lg font-medium text-zinc-100">{report.title}</h4>
                  <div className="flex items-center gap-2 text-xs text-zinc-500 mt-1">
                    <Calendar className="w-3 h-3" />
                    {report.createdAt?.toDate ? report.createdAt.toDate().toLocaleDateString() : 'Recent'}
                  </div>
                </div>
                <button className="px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 rounded-lg text-sm transition-colors">
                  View Details
                </button>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-zinc-900/20 border border-zinc-800/50 rounded-2xl border-dashed">
            <FileText className="w-12 h-12 text-zinc-600 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-zinc-300 mb-2">No reports yet</h3>
            <p className="text-zinc-500 text-sm max-w-sm mx-auto mb-6">
              Upload a floor plan to get your first AI-powered Vastu analysis.
            </p>
            <Link to="/analyzer" className="px-6 py-3 bg-amber-500 hover:bg-amber-600 text-zinc-950 font-medium rounded-xl transition-colors inline-block">
              Analyze Floor Plan
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
