import React, { useState } from 'react';
import { GoogleGenAI } from '@google/genai';
import { motion } from 'motion/react';
import { MapPin, Search, Loader2, Star, Navigation, ArrowLeft } from 'lucide-react';
import Markdown from 'react-markdown';
import { Link } from 'react-router-dom';

export default function FindConsultants() {
  const [query, setQuery] = useState('');
  const [location, setLocation] = useState('');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<string | null>(null);
  const [places, setPlaces] = useState<any[]>([]);
  const [error, setError] = useState<string | null>(null);

  const searchConsultants = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim() && !location.trim()) return;
    
    setLoading(true);
    setError(null);
    setResults(null);
    setPlaces([]);
    
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      
      const prompt = `Find Vastu consultants, astrologers, or Vastu experts near ${location}. ${query}`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash', // Maps grounding requires 2.5 series
        contents: prompt,
        config: {
          tools: [{ googleMaps: {} }],
        }
      });

      if (response.text) {
        setResults(response.text);
      }

      // Extract places from grounding metadata
      const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
      if (chunks) {
        const extractedPlaces = chunks
          .filter(chunk => chunk.maps)
          .map(chunk => chunk.maps);
        setPlaces(extractedPlaces);
      }

    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Failed to search for consultants.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <header className="mb-8">
        <Link to="/" className="inline-flex items-center text-sm text-zinc-400 hover:text-amber-500 transition-colors mb-4">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Dashboard
        </Link>
        <h1 className="text-3xl font-serif text-amber-50 mb-2 flex items-center gap-3">
          <MapPin className="w-8 h-8 text-amber-500" />
          Find Vastu Experts
        </h1>
        <p className="text-zinc-400">Discover top-rated Vastu consultants and experts in your area.</p>
      </header>

      <div className="bg-zinc-900/50 border border-zinc-800 p-6 rounded-2xl">
        <form onSubmit={searchConsultants} className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-zinc-500" />
            </div>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="e.g., Best Vastu consultant for commercial spaces"
              className="block w-full pl-10 pr-3 py-3 border border-zinc-700 rounded-xl leading-5 bg-zinc-950 text-zinc-100 placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500/50 sm:text-sm transition-colors"
            />
          </div>
          <div className="flex-1 relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <MapPin className="h-5 w-5 text-zinc-500" />
            </div>
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="City, Neighborhood, or Zip Code"
              className="block w-full pl-10 pr-3 py-3 border border-zinc-700 rounded-xl leading-5 bg-zinc-950 text-zinc-100 placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500/50 sm:text-sm transition-colors"
            />
          </div>
          <button
            type="submit"
            disabled={loading || (!query.trim() && !location.trim())}
            className="px-6 py-3 bg-amber-500 hover:bg-amber-600 disabled:bg-zinc-800 disabled:text-zinc-500 text-zinc-950 font-medium rounded-xl transition-colors flex items-center justify-center gap-2"
          >
            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Search'}
          </button>
        </form>
      </div>

      {error && (
        <div className="p-4 bg-rose-500/10 border border-rose-500/20 rounded-xl text-rose-400 text-sm">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          {results ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-zinc-900/40 border border-zinc-800 rounded-2xl p-6"
            >
              <h2 className="text-xl font-serif text-amber-50 mb-4">AI Recommendations</h2>
              <div className="prose prose-invert prose-amber max-w-none">
                <div className="markdown-body">
                  <Markdown>{results}</Markdown>
                </div>
              </div>
            </motion.div>
          ) : (
            <div className="bg-zinc-900/20 border border-zinc-800/50 border-dashed rounded-2xl p-12 text-center">
              <Search className="w-12 h-12 text-zinc-700 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-zinc-300 mb-2">Search for Experts</h3>
              <p className="text-sm text-zinc-500 max-w-sm mx-auto">
                Enter your location and what you're looking for to get AI-powered recommendations grounded in real-world Google Maps data.
              </p>
            </div>
          )}
        </div>

        <div className="lg:col-span-1 space-y-4">
          <h2 className="text-xl font-serif text-amber-50 mb-4">Places Found</h2>
          {places.length > 0 ? (
            places.map((place, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-zinc-900/60 border border-zinc-800 rounded-xl p-4 hover:border-amber-500/30 transition-colors"
              >
                <h3 className="font-medium text-zinc-100">{place.title}</h3>
                <a
                  href={place.uri}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center text-sm text-amber-400 hover:text-amber-300"
                >
                  <Navigation className="w-4 h-4 mr-1" /> View on Maps
                </a>
              </motion.div>
            ))
          ) : (
            <div className="text-sm text-zinc-500 italic">
              {loading ? 'Searching maps...' : 'No specific places extracted yet.'}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
