import React, { useState } from 'react';
import { GoogleGenAI } from '@google/genai';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Zap, Flame, Droplets, Wind, Box, AlertCircle, CheckCircle2, ArrowLeft, Loader2, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { v4 as uuidv4 } from 'uuid';

export default function ApplianceAnalyzer() {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any | null>(null);
  const [error, setError] = useState<string | null>(null);
  const { user } = useAuth();

  const analyzeAppliance = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    if (!user) {
      setError("Please sign in to generate and save reports.");
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

      const prompt = `
        Analyze the appliance/object: "${query}" based on Modern Advanced Vastu principles (MahaVastu, 16 zones, 5 elements balancing).
        Determine its primary element (Fire, Water, Earth, Air, Space) based on its working mechanism (e.g., heating = fire, washing/cooling = water, spinning/movement = air, heavy storage = earth).
        
        Provide a structured JSON response with the following format exactly:
        {
          "appliance": "Name of the appliance",
          "element": "Primary Element (Fire, Water, Earth, Air, Space)",
          "workingEffect": "A brief explanation of how its mechanism affects the energy of the space.",
          "bestZones": ["List of 1-3 best Vastu zones for placement (e.g., South-East, East)"],
          "avoidZones": ["List of 1-3 zones to strictly avoid (e.g., North-East, South-West)"],
          "effects": "Detailed explanation of the positive/negative effects it creates in different zones.",
          "remedies": [
            {
              "defect": "Specific placement issue (e.g., Washing machine in South-East)",
              "remedy": "Name of the remedy",
              "steps": ["Step 1: Action...", "Step 2: Action..."]
            }
          ]
        }
      `;

      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
        }
      });

      const jsonStr = response.text?.trim() || '{}';
      const analysisData = JSON.parse(jsonStr);
      
      setResult(analysisData);
    } catch (err: any) {
      console.error("Error analyzing appliance", err);
      setError("Failed to analyze the appliance. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const getElementIcon = (element: string) => {
    const el = element.toLowerCase();
    if (el.includes('fire')) return <Flame className="w-5 h-5 text-rose-500" />;
    if (el.includes('water')) return <Droplets className="w-5 h-5 text-blue-500" />;
    if (el.includes('air')) return <Wind className="w-5 h-5 text-emerald-500" />;
    if (el.includes('earth')) return <Box className="w-5 h-5 text-amber-600" />;
    if (el.includes('space')) return <Zap className="w-5 h-5 text-purple-500" />;
    return <Sparkles className="w-5 h-5 text-amber-500" />;
  };

  const getElementColor = (element: string) => {
    const el = element.toLowerCase();
    if (el.includes('fire')) return 'text-rose-500 bg-rose-500/10 border-rose-500/20';
    if (el.includes('water')) return 'text-blue-500 bg-blue-500/10 border-blue-500/20';
    if (el.includes('air')) return 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20';
    if (el.includes('earth')) return 'text-amber-600 bg-amber-600/10 border-amber-600/20';
    if (el.includes('space')) return 'text-purple-500 bg-purple-500/10 border-purple-500/20';
    return 'text-amber-500 bg-amber-500/10 border-amber-500/20';
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-10">
        <Link to="/" className="inline-flex items-center text-sm text-zinc-400 hover:text-amber-500 transition-colors mb-4">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Dashboard
        </Link>
        <h1 className="text-3xl font-serif text-amber-50 mb-2">Appliance & Object Vastu</h1>
        <p className="text-zinc-400">Discover the elemental effect and ideal placement for any appliance worldwide.</p>
      </div>

      <form onSubmit={analyzeAppliance} className="mb-8">
        <div className="relative">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="e.g., Washing Machine, Microwave, Router, 3D Printer..."
            className="w-full bg-zinc-900/80 border border-zinc-800 rounded-2xl pl-12 pr-32 py-4 text-lg text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:border-amber-500/50 transition-colors shadow-inner"
          />
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-6 h-6 text-zinc-500" />
          <button
            type="submit"
            disabled={loading || !query.trim()}
            className="absolute right-2 top-1/2 -translate-y-1/2 px-6 py-2 bg-amber-500 hover:bg-amber-600 disabled:bg-zinc-800 disabled:text-zinc-500 text-zinc-950 font-medium rounded-xl transition-colors flex items-center gap-2"
          >
            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Analyze'}
          </button>
        </div>
      </form>

      {error && (
        <div className="mb-8 p-4 bg-rose-500/10 border border-rose-500/20 rounded-xl text-rose-400 flex items-center gap-3">
          <AlertCircle className="w-5 h-5 flex-shrink-0" />
          <p>{error}</p>
        </div>
      )}

      <AnimatePresence mode="wait">
        {result && (
          <motion.div
            key="result"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="bg-zinc-900/50 border border-zinc-800 rounded-3xl overflow-hidden shadow-2xl"
          >
            <div className="p-8 border-b border-zinc-800/50">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h2 className="text-3xl font-serif text-amber-50 mb-2">{result.appliance}</h2>
                  <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border ${getElementColor(result.element)}`}>
                    {getElementIcon(result.element)}
                    <span className="text-sm font-medium">{result.element} Element</span>
                  </div>
                </div>
              </div>
              <p className="text-zinc-300 leading-relaxed text-lg">
                {result.workingEffect}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-zinc-800/50">
              <div className="bg-zinc-900/80 p-8">
                <h3 className="text-lg font-medium text-emerald-400 mb-4 flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5" /> Best Zones
                </h3>
                <ul className="space-y-3">
                  {result.bestZones.map((zone: string, i: number) => (
                    <li key={i} className="flex items-start gap-3 text-zinc-300">
                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2 flex-shrink-0" />
                      {zone}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-zinc-900/80 p-8">
                <h3 className="text-lg font-medium text-rose-400 mb-4 flex items-center gap-2">
                  <AlertCircle className="w-5 h-5" /> Zones to Avoid
                </h3>
                <ul className="space-y-3">
                  {result.avoidZones.map((zone: string, i: number) => (
                    <li key={i} className="flex items-start gap-3 text-zinc-300">
                      <div className="w-1.5 h-1.5 rounded-full bg-rose-500 mt-2 flex-shrink-0" />
                      {zone}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="p-8 border-t border-zinc-800/50 bg-zinc-900/30">
              <h3 className="text-lg font-medium text-amber-400 mb-4">Vastu Effects</h3>
              <p className="text-zinc-400 leading-relaxed mb-8">
                {result.effects}
              </p>

              <h3 className="text-lg font-medium text-amber-400 mb-4">Step-by-Step Remedies for Wrong Placement</h3>
              <ul className="space-y-4">
                {result.remedies.map((remedy: any, i: number) => (
                  <li key={i} className="bg-zinc-950/50 p-4 rounded-xl border border-zinc-800/50">
                    <div className="flex items-start gap-3 mb-3">
                      <div className="w-8 h-8 rounded-full bg-amber-500/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Sparkles className="w-4 h-4 text-amber-500" />
                      </div>
                      <div>
                        <h4 className="text-base font-medium text-amber-400">{remedy.remedy}</h4>
                        {remedy.defect && <p className="text-sm text-zinc-400 mt-0.5">For: {remedy.defect}</p>}
                      </div>
                    </div>
                    <ol className="list-decimal list-inside space-y-2 ml-11 text-sm text-zinc-300">
                      {remedy.steps?.map((step: string, j: number) => (
                        <li key={j} className="leading-relaxed">{step}</li>
                      ))}
                    </ol>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
