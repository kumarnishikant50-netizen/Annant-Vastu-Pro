import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Sparkles, AlertCircle, CheckCircle2, FileText, Calendar, Compass, Star, Hand, Zap } from 'lucide-react';
import { motion } from 'motion/react';

export default function ReportView() {
  const { id } = useParams<{ id: string }>();
  const [report, setReport] = useState<any | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>("Report not found (Firebase removed).");

  useEffect(() => {
    // Firebase fetch removed
  }, [id]);

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <div className="w-8 h-8 border-2 border-amber-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (error || !report) {
    return (
      <div className="text-center py-20">
        <AlertCircle className="w-12 h-12 text-rose-500 mx-auto mb-4" />
        <h2 className="text-xl font-medium text-zinc-200 mb-2">{error || "Report not found"}</h2>
        <Link to="/" className="text-amber-500 hover:text-amber-400">Return to Dashboard</Link>
      </div>
    );
  }

  const getIcon = () => {
    switch (report.type) {
      case 'instant': return <Compass className="w-6 h-6 text-amber-400 print:text-amber-600" />;
      case 'kundali': return <Star className="w-6 h-6 text-amber-400 print:text-amber-600" />;
      case 'palmistry': return <Hand className="w-6 h-6 text-amber-400 print:text-amber-600" />;
      case 'appliance': return <Zap className="w-6 h-6 text-amber-400 print:text-amber-600" />;
      default: return <FileText className="w-6 h-6 text-amber-400 print:text-amber-600" />;
    }
  };

  const renderContent = () => {
    const data = report.data || report; // Fallback for old reports

    if (report.type === 'kundali') {
      return (
        <div className="space-y-6">
          <h3 className="text-lg font-medium text-amber-400">Basic Details</h3>
          <pre className="text-zinc-300 whitespace-pre-wrap font-sans bg-zinc-950/50 p-4 rounded-xl">
            {JSON.stringify(data.basicDetails, null, 2)}
          </pre>
          <h3 className="text-lg font-medium text-amber-400">Life Predictions</h3>
          <pre className="text-zinc-300 whitespace-pre-wrap font-sans bg-zinc-950/50 p-4 rounded-xl">
            {JSON.stringify(data.lifePredictions, null, 2)}
          </pre>
          {/* Add more detailed rendering as needed */}
          <p className="text-sm text-zinc-500 italic">For full detailed view, please generate a new Kundali from the Kundali Maker.</p>
        </div>
      );
    }

    if (report.type === 'palmistry') {
      return (
        <div className="space-y-6">
          <h3 className="text-lg font-medium text-amber-400">Overall Reading</h3>
          <p className="text-zinc-300 leading-relaxed bg-zinc-950/50 p-4 rounded-xl">{data.overallReading}</p>
          <h3 className="text-lg font-medium text-amber-400">Major Lines</h3>
          <pre className="text-zinc-300 whitespace-pre-wrap font-sans bg-zinc-950/50 p-4 rounded-xl">
            {JSON.stringify(data.majorLines, null, 2)}
          </pre>
        </div>
      );
    }

    if (report.type === 'appliance') {
      return (
        <div className="space-y-6">
          <h3 className="text-lg font-medium text-amber-400">Element: {data.element}</h3>
          <p className="text-zinc-300 leading-relaxed bg-zinc-950/50 p-4 rounded-xl">{data.workingEffect}</p>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-emerald-500/10 p-4 rounded-xl">
              <h4 className="text-emerald-400 font-medium mb-2">Best Zones</h4>
              <ul className="list-disc pl-4 text-zinc-300">
                {data.bestZones?.map((z: string, i: number) => <li key={i}>{z}</li>)}
              </ul>
            </div>
            <div className="bg-rose-500/10 p-4 rounded-xl">
              <h4 className="text-rose-400 font-medium mb-2">Avoid Zones</h4>
              <ul className="list-disc pl-4 text-zinc-300">
                {data.avoidZones?.map((z: string, i: number) => <li key={i}>{z}</li>)}
              </ul>
            </div>
          </div>
        </div>
      );
    }

    // Default Vastu (Floorplan, Instant, Manual)
    return (
      <div className="space-y-8">
        <div>
          <h3 className="text-lg font-medium text-zinc-200 mb-3 print:text-gray-800 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-amber-500" /> Overall Analysis
          </h3>
          <p className="text-zinc-400 leading-relaxed bg-zinc-950/50 p-5 rounded-xl border border-zinc-800/50 print:bg-transparent print:border-gray-300 print:text-black">
            {data.analysis}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-lg font-medium text-rose-400 flex items-center gap-2 mb-4 print:text-red-700">
              <AlertCircle className="w-5 h-5" /> Detected Defects
            </h3>
            <ul className="space-y-3">
              {data.defects?.map((defect: string, i: number) => (
                <li key={i} className="text-zinc-300 flex items-start gap-3 bg-rose-500/5 p-4 rounded-xl border border-rose-500/10 print:bg-transparent print:border-gray-300 print:text-black">
                  <span className="w-2 h-2 rounded-full bg-rose-500/50 mt-2 shrink-0 print:bg-red-500" />
                  <span className="leading-relaxed">{defect}</span>
                </li>
              ))}
              {(!data.defects || data.defects.length === 0) && (
                <li className="text-zinc-500 italic">No defects identified.</li>
              )}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-medium text-emerald-400 flex items-center gap-2 mb-4 print:text-green-700">
              <CheckCircle2 className="w-5 h-5" /> Suggested Remedies
            </h3>
            <ul className="space-y-3">
              {data.remedies?.map((remedy: any, i: number) => (
                <li key={i} className="text-zinc-300 flex items-start gap-3 bg-emerald-500/5 p-4 rounded-xl border border-emerald-500/10 print:bg-transparent print:border-gray-300 print:text-black">
                  <span className="text-emerald-500 mt-1 shrink-0">✦</span>
                  <div className="leading-relaxed">
                    {typeof remedy === 'string' ? remedy : (
                      <>
                        <strong>{remedy.defect || remedy.remedy}</strong>
                        {remedy.steps && (
                          <ul className="mt-2 space-y-1 text-sm text-zinc-400">
                            {remedy.steps.map((step: string, j: number) => (
                              <li key={j}>{step}</li>
                            ))}
                          </ul>
                        )}
                      </>
                    )}
                  </div>
                </li>
              ))}
              {(!data.remedies || data.remedies.length === 0) && (
                <li className="text-zinc-500 italic">No remedies suggested.</li>
              )}
            </ul>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6 print:hidden">
        <Link to="/" className="inline-flex items-center text-sm text-zinc-400 hover:text-amber-500 transition-colors">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Dashboard
        </Link>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-zinc-900/80 backdrop-blur-xl border border-zinc-800 rounded-2xl p-6 shadow-2xl print:bg-white print:border-none print:shadow-none print:text-black print:p-0"
      >
        <div className="flex items-center justify-between mb-8 pb-6 border-b border-zinc-800 print:border-gray-300">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-amber-500/20 flex items-center justify-center print:bg-amber-100">
              {getIcon()}
            </div>
            <div>
              <h1 className="text-2xl font-serif text-amber-50 print:text-black">{report.title}</h1>
              <div className="flex items-center gap-3 mt-1 text-sm text-zinc-500 print:text-gray-500">
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" />
                  {report.createdAt?.toDate ? report.createdAt.toDate().toLocaleDateString() : new Date(report.createdAt).toLocaleDateString()}
                </span>
                {report.data?.direction && (
                  <span className="flex items-center gap-1">
                    <Compass className="w-3.5 h-3.5" />
                    Facing: {report.data.direction}
                  </span>
                )}
              </div>
            </div>
          </div>
          <button 
            onClick={() => window.print()}
            className="px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 rounded-lg transition-colors print:hidden text-sm font-medium"
          >
            Print Report
          </button>
        </div>

        {renderContent()}
      </motion.div>
    </div>
  );
}
