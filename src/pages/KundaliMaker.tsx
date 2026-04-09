import React, { useState } from 'react';
import { GoogleGenAI } from '@google/genai';
import { motion, AnimatePresence } from 'motion/react';
import { Star, MapPin, Calendar, Clock, ArrowLeft, Loader2, Sparkles, AlertCircle, Moon, Sun, ShieldAlert, Gem, Activity, Heart, Briefcase, CircleDot, SunMoon, Download } from 'lucide-react';
import { Link } from 'react-router-dom';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
import { useAuth } from '../contexts/AuthContext';
import { v4 as uuidv4 } from 'uuid';

const KundaliChart = ({ chartData }: { chartData: any[] }) => {
  const getSign = (name: string) => chartData?.find(d => d.sign.toLowerCase().includes(name.toLowerCase())) || { planets: '', isAscendant: false };

  const boxes = [
    { id: 'Pisces', x: 0, y: 0, data: getSign('Pisces') },
    { id: 'Aries', x: 100, y: 0, data: getSign('Aries') },
    { id: 'Taurus', x: 200, y: 0, data: getSign('Taurus') },
    { id: 'Gemini', x: 300, y: 0, data: getSign('Gemini') },
    { id: 'Aquarius', x: 0, y: 100, data: getSign('Aquarius') },
    { id: 'Cancer', x: 300, y: 100, data: getSign('Cancer') },
    { id: 'Capricorn', x: 0, y: 200, data: getSign('Capricorn') },
    { id: 'Leo', x: 300, y: 200, data: getSign('Leo') },
    { id: 'Sagittarius', x: 0, y: 300, data: getSign('Sagittarius') },
    { id: 'Scorpio', x: 100, y: 300, data: getSign('Scorpio') },
    { id: 'Libra', x: 200, y: 300, data: getSign('Libra') },
    { id: 'Virgo', x: 300, y: 300, data: getSign('Virgo') },
  ];

  return (
    <div className="relative w-full max-w-md mx-auto aspect-square bg-amber-500/5 border-2 border-amber-500/20 p-2 rounded-xl">
      <svg viewBox="0 0 400 400" className="w-full h-full">
        <rect x="0" y="0" width="400" height="400" fill="none" stroke="currentColor" strokeWidth="2" className="text-amber-500/50" />
        <line x1="100" y1="0" x2="100" y2="400" stroke="currentColor" strokeWidth="2" className="text-amber-500/50" />
        <line x1="200" y1="0" x2="200" y2="100" stroke="currentColor" strokeWidth="2" className="text-amber-500/50" />
        <line x1="200" y1="300" x2="200" y2="400" stroke="currentColor" strokeWidth="2" className="text-amber-500/50" />
        <line x1="300" y1="0" x2="300" y2="400" stroke="currentColor" strokeWidth="2" className="text-amber-500/50" />
        
        <line x1="0" y1="100" x2="400" y2="100" stroke="currentColor" strokeWidth="2" className="text-amber-500/50" />
        <line x1="0" y1="200" x2="100" y2="200" stroke="currentColor" strokeWidth="2" className="text-amber-500/50" />
        <line x1="300" y1="200" x2="400" y2="200" stroke="currentColor" strokeWidth="2" className="text-amber-500/50" />
        <line x1="0" y1="300" x2="400" y2="300" stroke="currentColor" strokeWidth="2" className="text-amber-500/50" />

        <line x1="100" y1="100" x2="300" y2="300" stroke="currentColor" strokeWidth="1" className="text-amber-500/20" />
        <line x1="300" y1="100" x2="100" y2="300" stroke="currentColor" strokeWidth="1" className="text-amber-500/20" />

        {boxes.map((box, i) => (
          <g key={i} transform={`translate(${box.x}, ${box.y})`}>
            <text x="5" y="15" className="text-[10px] fill-amber-500/50">{box.id}</text>
            <text x="50" y="50" textAnchor="middle" className="text-sm fill-amber-400 font-bold">
              {box.data.planets}
            </text>
            {box.data.isAscendant && (
              <text x="50" y="85" textAnchor="middle" className="text-xs fill-rose-400 font-bold">Asc</text>
            )}
          </g>
        ))}
      </svg>
    </div>
  );
};

export default function KundaliMaker() {
  const [name, setName] = useState('');
  const [dob, setDob] = useState('');
  const [tob, setTob] = useState('');
  const [pob, setPob] = useState('');
  
  const [loading, setLoading] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [result, setResult] = useState<any | null>(null);
  const [error, setError] = useState<string | null>(null);
  const { user } = useAuth();

  const downloadPDF = async () => {
    const element = document.getElementById('kundali-report');
    if (!element) return;
    
    setDownloading(true);
    try {
      const canvas = await html2canvas(element, { 
        scale: 2, 
        useCORS: true, 
        backgroundColor: '#09090b',
        windowWidth: element.scrollWidth,
        windowHeight: element.scrollHeight
      });
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
      
      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save(`${name.replace(/\s+/g, '_')}_Kundali_Report.pdf`);
    } catch (error) {
      console.error('Error generating PDF', error);
    } finally {
      setDownloading(false);
    }
  };

  const generateKundali = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !dob || !tob || !pob) return;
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
        Act as an expert Vedic Astrologer (Jyotishacharya). Generate a highly detailed, professional Kundali (Birth Chart) analysis for ${name}, born on ${dob} at ${tob} in ${pob}.
        Calculate (or accurately estimate based on standard astrological ephemeris) the planetary positions, Lagna, Rashi, Nakshatra, and Panchang details.
        Use traditional Sanskrit terminology alongside English explanations. Maintain a wise, respectful, and deeply analytical tone.
        
        Provide a structured JSON response exactly matching this format:
        {
          "basicDetails": {
            "ascendant": "Lagna (Ascendant) Sign",
            "moonSign": "Rashi (Moon Sign)",
            "sunSign": "Sun Sign",
            "nakshatra": "Birth Nakshatra and Pada (Charan)",
            "tithi": "Lunar Day (Tithi)",
            "gana": "Deva/Manushya/Rakshasa",
            "nadi": "Adi/Madhya/Antya"
          },
          "chartSigns": [
            { "sign": "Aries", "planets": "Su, Me", "isAscendant": true },
            { "sign": "Taurus", "planets": "", "isAscendant": false },
            { "sign": "Gemini", "planets": "Mo", "isAscendant": false },
            { "sign": "Cancer", "planets": "", "isAscendant": false },
            { "sign": "Leo", "planets": "", "isAscendant": false },
            { "sign": "Virgo", "planets": "", "isAscendant": false },
            { "sign": "Libra", "planets": "", "isAscendant": false },
            { "sign": "Scorpio", "planets": "", "isAscendant": false },
            { "sign": "Sagittarius", "planets": "", "isAscendant": false },
            { "sign": "Capricorn", "planets": "", "isAscendant": false },
            { "sign": "Aquarius", "planets": "", "isAscendant": false },
            { "sign": "Pisces", "planets": "", "isAscendant": false }
          ],
          "planetaryPositions": [
            { "planet": "Sun (Surya)", "house": "1st", "sign": "Aries", "dignity": "Exalted/Own/Enemy", "effect": "Brief effect" }
          ],
          "yogas": [
            { "name": "Name of Yoga (e.g., Gajakesari Yoga)", "effect": "What it brings to life" }
          ],
          "doshas": [
            { "name": "e.g., Manglik Dosha, Sade Sati", "presence": "Yes/No/Partial", "remedy": "Specific remedy if present" }
          ],
          "dasha": {
            "current": "Estimated Current Mahadasha",
            "prediction": "How this period will affect them"
          },
          "lifeAspects": {
            "personality": "Deep psychological and spiritual analysis of their nature.",
            "health": "Health predispositions and vitality.",
            "career": "Profession, wealth accumulation, and success.",
            "marriage": "Relationships, spouse characteristics, and marital harmony."
          },
          "luckyElements": {
            "colors": ["Color 1", "Color 2"],
            "numbers": [1, 9],
            "days": ["Monday", "Thursday"],
            "gemstone": "Primary life stone (Ratna) and wearing instructions"
          },
          "remedies": [
            { "name": "Remedy Name", "purpose": "Why do this", "steps": ["Step 1: Detailed action", "Step 2: Detailed action"] }
          ]
        }
      `;

      const response = await ai.models.generateContent({
        model: 'gemini-3.1-pro-preview', // Pro model for better reasoning and astrological calculation estimation
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
        }
      });

      const jsonStr = response.text?.trim() || '{}';
      const analysisData = JSON.parse(jsonStr);
      
      setResult(analysisData);
    } catch (err: any) {
      console.error("Error generating Kundali", err);
      setError("Failed to generate Kundali. Please check the details and try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div className="text-center mb-10">
        <Link to="/" className="inline-flex items-center text-sm text-zinc-400 hover:text-amber-500 transition-colors mb-4">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Dashboard
        </Link>
        <h1 className="text-4xl font-serif text-amber-50 mb-2">Vedic Kundali Maker</h1>
        <p className="text-zinc-400">Deep Astrological Insights by AI Jyotishacharya</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Form Section */}
        <div className="lg:col-span-4">
          <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6 sticky top-8">
            <h2 className="text-xl font-medium text-amber-50 mb-6 flex items-center gap-2">
              <Star className="w-5 h-5 text-amber-500" /> Birth Details
            </h2>
            <form onSubmit={generateKundali} className="space-y-4">
              <div>
                <label className="block text-xs text-zinc-400 mb-1 ml-1">Full Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-zinc-950/50 border border-zinc-800 rounded-xl px-4 py-3 text-sm text-zinc-200 focus:outline-none focus:border-amber-500/50 transition-colors"
                  placeholder="e.g., Rahul Sharma"
                />
              </div>
              <div>
                <label className="block text-xs text-zinc-400 mb-1 ml-1">Date of Birth</label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                  <input
                    type="date"
                    required
                    value={dob}
                    onChange={(e) => setDob(e.target.value)}
                    className="w-full bg-zinc-950/50 border border-zinc-800 rounded-xl pl-10 pr-4 py-3 text-sm text-zinc-200 focus:outline-none focus:border-amber-500/50 transition-colors"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs text-zinc-400 mb-1 ml-1">Time of Birth</label>
                <div className="relative">
                  <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                  <input
                    type="time"
                    required
                    value={tob}
                    onChange={(e) => setTob(e.target.value)}
                    className="w-full bg-zinc-950/50 border border-zinc-800 rounded-xl pl-10 pr-4 py-3 text-sm text-zinc-200 focus:outline-none focus:border-amber-500/50 transition-colors"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs text-zinc-400 mb-1 ml-1">Place of Birth</label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                  <input
                    type="text"
                    required
                    value={pob}
                    onChange={(e) => setPob(e.target.value)}
                    className="w-full bg-zinc-950/50 border border-zinc-800 rounded-xl pl-10 pr-4 py-3 text-sm text-zinc-200 focus:outline-none focus:border-amber-500/50 transition-colors"
                    placeholder="City, State, Country"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading || !name || !dob || !tob || !pob}
                className="w-full mt-6 py-3 px-4 bg-amber-500 hover:bg-amber-600 disabled:bg-zinc-800 disabled:text-zinc-500 text-zinc-950 font-medium rounded-xl transition-colors flex items-center justify-center gap-2 shadow-lg shadow-amber-500/20 disabled:shadow-none"
              >
                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5" />}
                {loading ? 'Calculating Chart...' : 'Generate Kundali'}
              </button>
            </form>

            {error && (
              <div className="mt-4 p-4 bg-rose-500/10 border border-rose-500/20 rounded-xl text-rose-400 text-sm flex items-start gap-2">
                <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <p>{error}</p>
              </div>
            )}
          </div>
        </div>

        {/* Results Section */}
        <div className="lg:col-span-8">
          <AnimatePresence mode="wait">
            {!result && !loading && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="h-full min-h-[500px] border-2 border-dashed border-zinc-800 rounded-2xl flex flex-col items-center justify-center text-zinc-500 p-8 text-center"
              >
                <SunMoon className="w-16 h-16 mb-4 opacity-20" />
                <p className="max-w-md">Enter your birth details to generate a highly detailed, professional Vedic Birth Chart analysis.</p>
              </motion.div>
            )}

            {loading && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="h-full min-h-[500px] border border-zinc-800 bg-zinc-900/30 rounded-2xl flex flex-col items-center justify-center p-8"
              >
                <div className="relative w-24 h-24 mb-8">
                  <div className="absolute inset-0 border-4 border-amber-500/20 rounded-full" />
                  <div className="absolute inset-0 border-4 border-amber-500 rounded-full border-t-transparent animate-spin" />
                  <Star className="absolute inset-0 m-auto w-8 h-8 text-amber-500 animate-pulse" />
                </div>
                <h3 className="text-xl font-medium text-amber-50 mb-2">Aligning the Stars...</h3>
                <p className="text-zinc-400 text-sm text-center max-w-sm">
                  Calculating planetary positions, checking for Yogas and Doshas, and consulting the cosmic records.
                </p>
              </motion.div>
            )}

            {result && !loading && (
              <div className="space-y-6">
                <div className="flex justify-end mb-4">
                  <button
                    onClick={downloadPDF}
                    disabled={downloading}
                    className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-zinc-950 font-medium rounded-xl transition-colors flex items-center gap-2 disabled:opacity-50"
                  >
                    {downloading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />}
                    {downloading ? 'Generating PDF...' : 'Download Report'}
                  </button>
                </div>

                <motion.div
                  id="kundali-report"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-6 bg-[#09090b] p-4 rounded-2xl"
                >
                  <div className="text-center pb-6 border-b border-zinc-800">
                    <h2 className="text-3xl font-serif text-amber-50">{name}'s Kundali</h2>
                    <p className="text-zinc-400 mt-1">{dob} | {tob} | {pob}</p>
                  </div>

                  {/* Kundali Chart */}
                  <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6">
                    <h3 className="text-lg font-serif text-amber-50 mb-6 text-center flex items-center justify-center gap-2">
                      <Star className="w-5 h-5 text-amber-500" /> South Indian Birth Chart (Rasi Chakra)
                    </h3>
                    <KundaliChart chartData={result.chartSigns} />
                  </div>

                  {/* Basic Details Grid */}
                <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6">
                  <h3 className="text-lg font-serif text-amber-50 mb-4 flex items-center gap-2">
                    <CircleDot className="w-5 h-5 text-amber-500" /> Panchang & Basic Details
                  </h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="bg-zinc-950/50 p-3 rounded-xl border border-zinc-800/50">
                      <div className="text-xs text-zinc-500 mb-1">Lagna (Ascendant)</div>
                      <div className="font-medium text-amber-400">{result.basicDetails.ascendant}</div>
                    </div>
                    <div className="bg-zinc-950/50 p-3 rounded-xl border border-zinc-800/50">
                      <div className="text-xs text-zinc-500 mb-1">Rashi (Moon Sign)</div>
                      <div className="font-medium text-zinc-200">{result.basicDetails.moonSign}</div>
                    </div>
                    <div className="bg-zinc-950/50 p-3 rounded-xl border border-zinc-800/50">
                      <div className="text-xs text-zinc-500 mb-1">Sun Sign</div>
                      <div className="font-medium text-zinc-200">{result.basicDetails.sunSign}</div>
                    </div>
                    <div className="bg-zinc-950/50 p-3 rounded-xl border border-zinc-800/50">
                      <div className="text-xs text-zinc-500 mb-1">Nakshatra & Pada</div>
                      <div className="font-medium text-zinc-200">{result.basicDetails.nakshatra}</div>
                    </div>
                    <div className="bg-zinc-950/50 p-3 rounded-xl border border-zinc-800/50">
                      <div className="text-xs text-zinc-500 mb-1">Tithi</div>
                      <div className="font-medium text-zinc-200">{result.basicDetails.tithi}</div>
                    </div>
                    <div className="bg-zinc-950/50 p-3 rounded-xl border border-zinc-800/50">
                      <div className="text-xs text-zinc-500 mb-1">Gana</div>
                      <div className="font-medium text-zinc-200">{result.basicDetails.gana}</div>
                    </div>
                    <div className="bg-zinc-950/50 p-3 rounded-xl border border-zinc-800/50">
                      <div className="text-xs text-zinc-500 mb-1">Nadi</div>
                      <div className="font-medium text-zinc-200">{result.basicDetails.nadi}</div>
                    </div>
                  </div>
                </div>

                {/* Life Aspects */}
                <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6">
                  <h3 className="text-lg font-serif text-amber-50 mb-6 flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-amber-500" /> Life Blueprint Analysis
                  </h3>
                  <div className="space-y-6">
                    <div>
                      <h4 className="text-sm font-medium text-amber-400 mb-2 flex items-center gap-2">
                        <Star className="w-4 h-4" /> Personality & Soul Path
                      </h4>
                      <p className="text-zinc-300 text-sm leading-relaxed">{result.lifeAspects.personality}</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="bg-zinc-950/50 p-4 rounded-xl border border-zinc-800/50">
                        <h4 className="text-sm font-medium text-emerald-400 mb-2 flex items-center gap-2">
                          <Briefcase className="w-4 h-4" /> Career & Wealth
                        </h4>
                        <p className="text-zinc-400 text-sm leading-relaxed">{result.lifeAspects.career}</p>
                      </div>
                      <div className="bg-zinc-950/50 p-4 rounded-xl border border-zinc-800/50">
                        <h4 className="text-sm font-medium text-rose-400 mb-2 flex items-center gap-2">
                          <Heart className="w-4 h-4" /> Marriage & Relationships
                        </h4>
                        <p className="text-zinc-400 text-sm leading-relaxed">{result.lifeAspects.marriage}</p>
                      </div>
                      <div className="bg-zinc-950/50 p-4 rounded-xl border border-zinc-800/50 md:col-span-2">
                        <h4 className="text-sm font-medium text-blue-400 mb-2 flex items-center gap-2">
                          <Activity className="w-4 h-4" /> Health & Vitality
                        </h4>
                        <p className="text-zinc-400 text-sm leading-relaxed">{result.lifeAspects.health}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Yogas & Doshas */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Yogas */}
                  <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6">
                    <h3 className="text-lg font-serif text-emerald-400 mb-4 flex items-center gap-2">
                      <Sun className="w-5 h-5" /> Auspicious Yogas
                    </h3>
                    <div className="space-y-4">
                      {result.yogas.map((yoga: any, idx: number) => (
                        <div key={idx} className="bg-emerald-500/5 border border-emerald-500/10 p-3 rounded-xl">
                          <div className="font-medium text-emerald-300 text-sm mb-1">{yoga.name}</div>
                          <div className="text-xs text-zinc-400">{yoga.effect}</div>
                        </div>
                      ))}
                      {result.yogas.length === 0 && (
                        <p className="text-sm text-zinc-500">No major specific yogas detected in this brief analysis.</p>
                      )}
                    </div>
                  </div>

                  {/* Doshas */}
                  <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6">
                    <h3 className="text-lg font-serif text-rose-400 mb-4 flex items-center gap-2">
                      <ShieldAlert className="w-5 h-5" /> Doshas & Challenges
                    </h3>
                    <div className="space-y-4">
                      {result.doshas.map((dosha: any, idx: number) => (
                        <div key={idx} className="bg-rose-500/5 border border-rose-500/10 p-3 rounded-xl">
                          <div className="flex justify-between items-start mb-1">
                            <div className="font-medium text-rose-300 text-sm">{dosha.name}</div>
                            <span className="text-[10px] px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-200 border border-rose-500/20">
                              {dosha.presence}
                            </span>
                          </div>
                          {dosha.presence !== 'No' && (
                            <div className="text-xs text-zinc-400 mt-2"><span className="text-rose-400/70">Remedy:</span> {dosha.remedy}</div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Planetary Positions */}
                <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6">
                  <h3 className="text-lg font-serif text-amber-50 mb-4">Planetary Positions (Graha Sthiti)</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {result.planetaryPositions.map((pos: any, idx: number) => (
                      <div key={idx} className="bg-zinc-950/50 border border-zinc-800/50 p-3 rounded-xl flex items-start gap-3">
                        <div className="w-10 h-10 rounded-full bg-zinc-900 flex flex-col items-center justify-center flex-shrink-0 border border-zinc-800">
                          <span className="text-xs font-medium text-amber-500 leading-none">{pos.house}</span>
                          <span className="text-[10px] text-zinc-500 leading-none mt-1">House</span>
                        </div>
                        <div>
                          <div className="text-sm font-medium text-zinc-200">{pos.planet}</div>
                          <div className="text-xs text-zinc-400 mt-0.5">in {pos.sign} <span className="text-zinc-600">•</span> <span className="text-amber-400/70">{pos.dignity}</span></div>
                          <div className="text-xs text-zinc-500 mt-1 line-clamp-2" title={pos.effect}>{pos.effect}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Dasha & Lucky Elements */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6">
                    <h3 className="text-lg font-serif text-amber-50 mb-4 flex items-center gap-2">
                      <Clock className="w-5 h-5 text-amber-500" /> Current Dasha
                    </h3>
                    <div className="bg-amber-500/5 border border-amber-500/10 p-4 rounded-xl">
                      <div className="font-medium text-amber-400 mb-2">{result.dasha.current}</div>
                      <p className="text-sm text-zinc-300 leading-relaxed">{result.dasha.prediction}</p>
                    </div>
                  </div>

                  <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6">
                    <h3 className="text-lg font-serif text-amber-50 mb-4 flex items-center gap-2">
                      <Gem className="w-5 h-5 text-amber-500" /> Lucky Elements
                    </h3>
                    <div className="space-y-4">
                      <div className="flex gap-4">
                        <div className="flex-1 bg-zinc-950/50 p-3 rounded-xl border border-zinc-800/50">
                          <div className="text-xs text-zinc-500 mb-1">Colors</div>
                          <div className="text-sm text-zinc-200">{result.luckyElements.colors.join(', ')}</div>
                        </div>
                        <div className="flex-1 bg-zinc-950/50 p-3 rounded-xl border border-zinc-800/50">
                          <div className="text-xs text-zinc-500 mb-1">Numbers</div>
                          <div className="text-sm text-zinc-200">{result.luckyElements.numbers.join(', ')}</div>
                        </div>
                      </div>
                      <div className="bg-zinc-950/50 p-3 rounded-xl border border-zinc-800/50">
                        <div className="text-xs text-zinc-500 mb-1">Favorable Days</div>
                        <div className="text-sm text-zinc-200">{result.luckyElements.days.join(', ')}</div>
                      </div>
                      <div className="bg-zinc-950/50 p-3 rounded-xl border border-zinc-800/50">
                        <div className="text-xs text-zinc-500 mb-1">Life Gemstone (Ratna)</div>
                        <div className="text-sm text-zinc-200">{result.luckyElements.gemstone}</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Remedies */}
                <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6">
                  <h3 className="text-lg font-serif text-amber-50 mb-4">Step-by-Step Vedic Remedies (Upaya)</h3>
                  <ul className="space-y-4">
                    {result.remedies.map((remedy: any, idx: number) => (
                      <li key={idx} className="bg-zinc-950/50 p-4 rounded-xl border border-zinc-800/50">
                        <div className="flex items-start gap-3 mb-3">
                          <div className="w-8 h-8 rounded-full bg-amber-500/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                            <Sparkles className="w-4 h-4 text-amber-500" />
                          </div>
                          <div>
                            <h4 className="text-base font-medium text-amber-400">{remedy.name}</h4>
                            <p className="text-sm text-zinc-400 mt-0.5">Purpose: {remedy.purpose}</p>
                          </div>
                        </div>
                        <ol className="list-decimal list-inside space-y-2 ml-11 text-sm text-zinc-300">
                          {remedy.steps.map((step: string, j: number) => (
                            <li key={j} className="leading-relaxed">{step}</li>
                          ))}
                        </ol>
                      </li>
                    ))}
                  </ul>
                </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
