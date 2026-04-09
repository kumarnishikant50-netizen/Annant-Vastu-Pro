import { useState, useCallback, useEffect } from 'react';
import { useDropzone } from 'react-dropzone';
import { GoogleGenAI } from '@google/genai';
import { Upload, FileImage, Sparkles, AlertCircle, CheckCircle2, RefreshCw, Download, Clock, ChevronRight, Calendar, ArrowLeft, Camera, User, Building2, MapPin } from 'lucide-react';
import { motion } from 'motion/react';
import { v4 as uuidv4 } from 'uuid';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export default function FloorPlanAnalyzer() {
  const [files, setFiles] = useState<File[]>([]);
  const [filePreviews, setFilePreviews] = useState<{file: File, url: string, isImage: boolean}[]>([]);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [history, setHistory] = useState<any[]>([]);
  const [astroDetails, setAstroDetails] = useState('');
  
  const [clientName, setClientName] = useState('');
  const [projectType, setProjectType] = useState('');
  const [location, setLocation] = useState('');
  
  const { user } = useAuth();

  useEffect(() => {
    // Firebase history fetch removed
  }, [user]);

  const loadHistoryItem = (item: any) => {
    setResult(item.data);
    setFiles([]);
    setFilePreviews([]);
    setError(null);
  };

  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      setFiles(acceptedFiles);
      const previews = acceptedFiles.map(f => ({
        file: f,
        url: URL.createObjectURL(f),
        isImage: f.type.startsWith('image/')
      }));
      setFilePreviews(previews);
      setResult(null);
      setError(null);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    multiple: true
  });

  const analyzeFloorPlan = async () => {
    if (files.length === 0) return;
    if (!user) {
      setError("Please sign in to generate and save reports.");
      return;
    }
    if (!clientName || !projectType || !location) {
      setError("Please fill in all project details (Client Name, Project Type, Location).");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      // Convert all files to base64 parts
      const fileParts = await Promise.all(files.map(async (f) => {
        return new Promise<any>((resolve, reject) => {
          const reader = new FileReader();
          reader.readAsDataURL(f);
          reader.onloadend = () => {
            const base64data = reader.result as string;
            const base64String = base64data.split(',')[1];
            resolve({
              inlineData: { data: base64String, mimeType: f.type || 'application/octet-stream' }
            });
          };
          reader.onerror = reject;
        });
      }));

      // Initialize Gemini AI
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

      const prompt = `
        Analyze these floor plan documents/images based on Modern Advanced Vastu principles (including MahaVastu, 16 zones, 32 entrances, 5 elements balancing, and space alchemy) AND Astro-Vastu.
        Assume North is at the top unless marked otherwise.
        ${astroDetails ? `The occupant's astrological details are: "${astroDetails}". Please correlate the Vastu zones with their astrological chart and planetary positions.` : ''}
        
        Provide a structured JSON response with the following format exactly:
        {
          "title": "A short title for the analysis",
          "analysis": "A detailed paragraph explaining the overall Vastu compliance and energy flow of this floor plan using modern advanced Vastu and Astro-Vastu concepts.",
          "defects": ["List of 3-5 specific Vastu defects found (e.g., Kitchen in North East causing water/fire element clash)"],
          "remedies": [
            {
              "defect": "Specific Vastu defect",
              "remedy": "Name of the remedy",
              "steps": ["Step 1: Get a red color tape...", "Step 2: Paste it on the floor..."]
            }
          ]
        }
        
        CRITICAL INSTRUCTION FOR REMEDIES:
        For every defect, provide highly detailed, step-by-step remedial actions that a user can follow easily. Break down complex remedies into simpler, actionable instructions. Do not just say "fix the entrance", explain EXACTLY how to fix it with specific colors, objects, or structural changes.
      `;

      const response = await ai.models.generateContent({
        model: 'gemini-3.1-pro-preview',
        contents: {
          parts: [
            ...fileParts,
            { text: prompt }
          ]
        },
        config: {
          responseMimeType: 'application/json',
        }
      });

        const jsonStr = response.text?.trim() || '{}';
        const analysisData = JSON.parse(jsonStr);

        const reportId = uuidv4();
        const newReportData = {
          id: reportId,
          userId: user.uid,
          type: 'floorplan',
          title: analysisData.title || `Vastu Analysis - ${clientName}`,
          clientName,
          projectType,
          location,
          data: analysisData,
          createdAt: new Date()
        };

        setHistory(prev => [{...newReportData, createdAt: new Date()}, ...prev].slice(0, 10));
        setResult(analysisData);
        setLoading(false);
    } catch (err: any) {
      console.error("Error analyzing floor plan", err);
      setError("Failed to analyze the floor plan. Please try again.");
      setLoading(false);
    }
  };

  const resetAnalyzer = () => {
    setFiles([]);
    filePreviews.forEach(p => URL.revokeObjectURL(p.url));
    setFilePreviews([]);
    setResult(null);
    setError(null);
  };

  return (
    <div className="max-w-5xl mx-auto">
      <div className="text-center mb-10 print:hidden">
        <Link to="/" className="inline-flex items-center text-sm text-zinc-400 hover:text-amber-500 transition-colors mb-4">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Dashboard
        </Link>
        <h1 className="text-3xl font-serif text-amber-50 mb-2">AI Vastu Analyzer</h1>
        <p className="text-zinc-400">Upload your floor plan for instant cosmic energy analysis</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left: Upload & Preview */}
        <div className="space-y-6 print:hidden">
          <div className="bg-zinc-900/50 border border-zinc-800/50 rounded-2xl p-6 backdrop-blur-sm">
            <h2 className="text-xl font-serif text-amber-400 mb-6 flex items-center gap-2">
              <FileImage className="w-5 h-5" /> Project Details
            </h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-zinc-400 mb-1 flex items-center gap-2">
                  <User className="w-4 h-4" /> Client Name
                </label>
                <input 
                  type="text" 
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder="e.g., John Doe"
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2.5 text-zinc-200 focus:outline-none focus:border-amber-500/50"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-zinc-400 mb-1 flex items-center gap-2">
                  <Building2 className="w-4 h-4" /> Project Type
                </label>
                <input 
                  type="text" 
                  value={projectType}
                  onChange={(e) => setProjectType(e.target.value)}
                  placeholder="e.g., Residential, Commercial"
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2.5 text-zinc-200 focus:outline-none focus:border-amber-500/50"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-zinc-400 mb-1 flex items-center gap-2">
                  <MapPin className="w-4 h-4" /> Location
                </label>
                <input 
                  type="text" 
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g., Mumbai, India"
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2.5 text-zinc-200 focus:outline-none focus:border-amber-500/50"
                />
              </div>
            </div>
          </div>

          {files.length === 0 ? (
            <div 
              {...getRootProps()} 
              className={`border-2 border-dashed rounded-2xl p-12 text-center cursor-pointer transition-all duration-300 flex flex-col items-center justify-center min-h-[400px]
                ${isDragActive ? 'border-amber-500 bg-amber-500/10' : 'border-zinc-700 hover:border-amber-500/50 hover:bg-zinc-900/50'}`}
            >
              <input {...getInputProps()} />
              <div className="w-16 h-16 rounded-full bg-zinc-800 flex items-center justify-center mb-4 shadow-inner">
                <Upload className="w-8 h-8 text-amber-500" />
              </div>
              <h3 className="text-xl font-medium text-zinc-200 mb-2">Upload Floor Plans & Documents</h3>
              <p className="text-zinc-500 text-sm max-w-xs mx-auto mb-6">
                Drag & drop multiple files here, or click to select.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 w-full max-w-xs mx-auto">
                <button 
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    document.getElementById('camera-input')?.click();
                  }}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-zinc-800 hover:bg-zinc-700 text-zinc-200 rounded-lg transition-colors border border-zinc-700"
                >
                  <Camera className="w-4 h-4" />
                  Take Photo
                </button>
                <input 
                  id="camera-input"
                  type="file" 
                  accept="image/*" 
                  capture="environment" 
                  className="hidden"
                  onChange={(e) => {
                    if (e.target.files && e.target.files.length > 0) {
                      onDrop(Array.from(e.target.files));
                    }
                  }}
                />
              </div>

              <div className="mt-6 flex items-center gap-2 text-xs text-zinc-600">
                <FileImage className="w-4 h-4" />
                Supports Images, PDFs, and more
              </div>
            </div>
          ) : (
            <div className="relative rounded-2xl overflow-hidden border border-zinc-800 bg-zinc-900/50 p-4">
              <div className="relative w-full rounded-xl overflow-hidden bg-zinc-950 p-4 min-h-[300px] flex flex-col">
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 flex-1">
                  {filePreviews.map((preview, idx) => (
                    <div key={idx} className="relative aspect-square rounded-lg overflow-hidden bg-zinc-800 border border-zinc-700 flex flex-col items-center justify-center p-2 text-center group">
                      {preview.isImage ? (
                        <img src={preview.url} alt={`Preview ${idx}`} className="w-full h-full object-cover rounded-md opacity-80 group-hover:opacity-100 transition-opacity" />
                      ) : (
                        <>
                          <FileImage className="w-8 h-8 text-zinc-500 mb-2" />
                          <span className="text-xs text-zinc-400 truncate w-full px-2" title={preview.file.name}>{preview.file.name}</span>
                        </>
                      )}
                    </div>
                  ))}
                </div>
                
                {/* Scanning Animation Overlay */}
                {loading && (
                  <motion.div 
                    initial={{ top: 0 }}
                    animate={{ top: '100%' }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                    className="absolute left-0 right-0 h-1 bg-amber-500 shadow-[0_0_20px_rgba(245,158,11,0.8)] z-10"
                  />
                )}
                {loading && (
                  <div className="absolute inset-0 bg-zinc-950/40 backdrop-blur-[2px] z-0 flex items-center justify-center">
                    <div className="bg-zinc-900/90 px-6 py-3 rounded-full border border-amber-500/30 flex items-center gap-3 shadow-2xl">
                      <Sparkles className="w-5 h-5 text-amber-400 animate-pulse" />
                      <span className="text-amber-50 font-medium tracking-wide">Analyzing Cosmic Energies...</span>
                    </div>
                  </div>
                )}
              </div>
              
              <div className="mt-4 flex flex-col gap-3">
                <div className="w-full">
                  <label className="block text-xs text-zinc-400 mb-1 ml-1">Astrological Details (Optional)</label>
                  <input
                    type="text"
                    placeholder="e.g., Aries Ascendant, Moon in 4th house..."
                    value={astroDetails}
                    onChange={(e) => setAstroDetails(e.target.value)}
                    className="w-full bg-zinc-950/50 border border-zinc-800 rounded-lg px-4 py-2 text-sm text-zinc-200 focus:outline-none focus:border-amber-500/50 transition-colors"
                  />
                </div>
                <div className="flex gap-3">
                  <button 
                    onClick={resetAnalyzer}
                    disabled={loading}
                    className="flex-1 py-3 px-4 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 rounded-xl font-medium transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
                  >
                    <RefreshCw className="w-4 h-4" /> Reset
                  </button>
                  {!result && (
                    <button 
                      onClick={analyzeFloorPlan}
                      disabled={loading}
                      className="flex-[2] py-3 px-4 bg-amber-500 hover:bg-amber-600 text-zinc-950 rounded-xl font-medium transition-colors disabled:opacity-50 flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(245,158,11,0.2)]"
                    >
                      <Sparkles className="w-4 h-4" /> Generate Vastu Report
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* History Section */}
          {history.length > 0 && (
            <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-4">
              <h3 className="text-sm font-medium text-zinc-300 mb-3 flex items-center gap-2">
                <Clock className="w-4 h-4" /> Recent Analyses
              </h3>
              <div className="space-y-2 max-h-[300px] overflow-y-auto custom-scrollbar pr-2">
                {history.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => loadHistoryItem(item)}
                    className="w-full text-left p-3 rounded-xl hover:bg-zinc-800/50 transition-colors border border-transparent hover:border-zinc-700 flex items-center justify-between group"
                  >
                    <div className="overflow-hidden pr-2">
                      <p className="text-sm font-medium text-zinc-200 truncate">{item.title}</p>
                      <p className="text-xs text-zinc-500 flex items-center gap-1 mt-1">
                        <Calendar className="w-3 h-3" />
                        {item.createdAt ? (item.createdAt.toDate ? item.createdAt.toDate().toLocaleDateString() : new Date(item.createdAt).toLocaleDateString()) : 'Just now'}
                      </p>
                    </div>
                    <ChevronRight className="w-4 h-4 text-zinc-600 group-hover:text-amber-500 transition-colors shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right: Results */}
        <div className="h-full print:w-full print:block">
          {error && (
            <div className="bg-red-500/10 border border-red-500/20 p-4 rounded-xl text-red-400 flex items-start gap-3 mb-6">
              <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
              <p className="text-sm">{error}</p>
            </div>
          )}

          {result ? (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-zinc-900/80 backdrop-blur-xl border border-zinc-800 rounded-2xl p-6 shadow-2xl h-full flex flex-col print:bg-white print:border-none print:shadow-none print:text-black print:p-0"
            >
              <div className="flex items-center justify-between mb-6 pb-6 border-b border-zinc-800 print:border-gray-300">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-amber-500/20 flex items-center justify-center print:bg-amber-100">
                    <Sparkles className="w-5 h-5 text-amber-400 print:text-amber-600" />
                  </div>
                  <div>
                    <h2 className="text-xl font-serif text-amber-50 print:text-black">{result.title}</h2>
                    <p className="text-xs text-zinc-500 uppercase tracking-wider mt-1 print:text-gray-500">AI Generated Report</p>
                  </div>
                </div>
                <button 
                  onClick={() => window.print()}
                  className="p-2 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 rounded-lg transition-colors print:hidden"
                  title="Download PDF"
                >
                  <Download className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-6 flex-1 overflow-y-auto pr-2 custom-scrollbar print:overflow-visible">
                <div>
                  <h3 className="text-sm font-medium text-zinc-300 mb-2 print:text-gray-800">Overall Analysis</h3>
                  <p className="text-sm text-zinc-400 leading-relaxed bg-zinc-950/50 p-4 rounded-xl border border-zinc-800/50 print:bg-transparent print:border-gray-300 print:text-black">
                    {result.analysis}
                  </p>
                </div>

                <div>
                  <h3 className="text-sm font-medium text-rose-400 flex items-center gap-2 mb-3 print:text-red-700">
                    <AlertCircle className="w-4 h-4" /> Detected Defects
                  </h3>
                  <ul className="space-y-2">
                    {result.defects?.map((defect: string, i: number) => (
                      <li key={i} className="text-sm text-zinc-300 flex items-start gap-2 bg-rose-500/5 p-3 rounded-xl border border-rose-500/10 print:bg-transparent print:border-gray-300 print:text-black">
                        <span className="w-1.5 h-1.5 rounded-full bg-rose-500/50 mt-1.5 shrink-0 print:bg-red-500" />
                        {defect}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-sm font-medium text-emerald-400 flex items-center gap-2 mb-3 print:text-green-700">
                    <CheckCircle2 className="w-4 h-4" /> Step-by-Step Remedies
                  </h3>
                  <ul className="space-y-4">
                    {result.remedies?.map((remedy: any, i: number) => (
                      <li key={i} className="bg-emerald-500/5 p-4 rounded-xl border border-emerald-500/10 print:bg-transparent print:border-gray-300 print:text-black">
                        <div className="flex items-start gap-3 mb-2">
                          <span className="text-emerald-500 text-xs mt-1 shrink-0">✦</span>
                          <div>
                            <h4 className="text-sm font-medium text-emerald-400 print:text-green-700">{remedy.remedy}</h4>
                            {remedy.defect && <p className="text-xs text-zinc-500 print:text-gray-500 mt-0.5">For: {remedy.defect}</p>}
                          </div>
                        </div>
                        <ol className="list-decimal list-inside space-y-1 ml-6 text-sm text-zinc-300 print:text-black">
                          {remedy.steps?.map((step: string, j: number) => (
                            <li key={j} className="leading-relaxed">{step}</li>
                          ))}
                        </ol>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ) : (
            <div className="h-full min-h-[400px] border border-zinc-800/50 bg-zinc-900/20 rounded-2xl border-dashed flex flex-col items-center justify-center p-8 text-center">
              <FileImage className="w-16 h-16 text-zinc-800 mb-4" />
              <h3 className="text-lg font-medium text-zinc-400 mb-2">Awaiting Floor Plan</h3>
              <p className="text-sm text-zinc-600 max-w-xs">
                Upload a floor plan and click generate to receive a detailed Vastu analysis report.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
