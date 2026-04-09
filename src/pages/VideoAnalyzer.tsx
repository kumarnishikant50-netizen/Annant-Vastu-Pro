import React, { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { GoogleGenAI } from '@google/genai';
import { motion, AnimatePresence } from 'motion/react';
import { Video, UploadCloud, Loader2, Play, FileText, CheckCircle2, ArrowLeft, Camera } from 'lucide-react';
import clsx from 'clsx';
import Markdown from 'react-markdown';
import { Link } from 'react-router-dom';

export default function VideoAnalyzer() {
  const [file, setFile] = useState<File | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [report, setReport] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);
  const [astroDetails, setAstroDetails] = useState('');

  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      setFile(acceptedFiles[0]);
      setReport(null);
      setError(null);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'video/*': ['.mp4', '.mov', '.avi', '.webm']
    },
    maxFiles: 1,
    maxSize: 50 * 1024 * 1024 // 50MB
  });

  const analyzeVideo = async () => {
    if (!file) return;
    
    setAnalyzing(true);
    setError(null);
    setProgress(10);
    
    try {
      // 1. Convert video to base64
      const reader = new FileReader();
      const base64Promise = new Promise<string>((resolve, reject) => {
        reader.onload = () => resolve(reader.result as string);
        reader.onerror = reject;
      });
      reader.readAsDataURL(file);
      const base64DataUrl = await base64Promise;
      const base64Data = base64DataUrl.split(',')[1];
      
      setProgress(30);

      // 2. Initialize Gemini
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      
      setProgress(50);

      // 3. Analyze with gemini-3.1-pro-preview
      const response = await ai.models.generateContent({
        model: 'gemini-3.1-pro-preview',
        contents: {
          parts: [
            {
              inlineData: {
                data: base64Data,
                mimeType: file.type || 'video/mp4'
              }
            },
            {
              text: `Analyze this video walkthrough of a property based on Modern Advanced Vastu principles (including MahaVastu, 16 zones, 5 elements balancing, and space alchemy) AND Astro-Vastu. Identify the main entrance direction if possible, the placement of key rooms (kitchen, bedrooms, bathrooms), and any visible Vastu defects. ${astroDetails ? `The occupant's astrological details are: "${astroDetails}". Please correlate the Vastu observations with their astrological chart.` : ''} Provide a structured report with observations and practical, modern remedies (like color therapy, metal strips, or elemental balancing without structural demolition, including Astro-Vastu remedies).`
            }
          ]
        }
      });

      setProgress(90);
      
      if (response.text) {
        setReport(response.text);
      } else {
        throw new Error("No analysis generated.");
      }
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Failed to analyze video. Ensure it is under 50MB and a supported format.');
    } finally {
      setAnalyzing(false);
      setProgress(100);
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
          <Video className="w-8 h-8 text-amber-500" />
          Video Walkthrough Analysis
        </h1>
        <p className="text-zinc-400">Upload a video tour of your property for a comprehensive AI Vastu assessment.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div 
            {...getRootProps()} 
            className={clsx(
              "border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-all duration-300",
              isDragActive ? "border-amber-500 bg-amber-500/5" : "border-zinc-700 hover:border-zinc-500 hover:bg-zinc-900/50",
              file && "border-emerald-500/50 bg-emerald-500/5"
            )}
          >
            <input {...getInputProps()} />
            
            {file ? (
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 flex items-center justify-center mb-4">
                  <CheckCircle2 className="w-8 h-8 text-emerald-400" />
                </div>
                <h3 className="text-lg font-medium text-zinc-200 mb-1">{file.name}</h3>
                <p className="text-sm text-zinc-500">{(file.size / (1024 * 1024)).toFixed(2)} MB</p>
                <button 
                  onClick={(e) => { e.stopPropagation(); setFile(null); setReport(null); }}
                  className="mt-4 text-sm text-rose-400 hover:text-rose-300"
                >
                  Remove video
                </button>
              </div>
            ) : (
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 rounded-full bg-zinc-800 flex items-center justify-center mb-4">
                  <UploadCloud className="w-8 h-8 text-zinc-400" />
                </div>
                <h3 className="text-lg font-medium text-zinc-200 mb-2">Upload Video Walkthrough</h3>
                <p className="text-sm text-zinc-500 max-w-xs mx-auto mb-6">
                  Drag & drop a video file here, or click to select. Max size: 50MB.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4 w-full max-w-xs mx-auto">
                  <button 
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      document.getElementById('video-camera-input')?.click();
                    }}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-zinc-800 hover:bg-zinc-700 text-zinc-200 rounded-lg transition-colors border border-zinc-700"
                  >
                    <Camera className="w-4 h-4" />
                    Record Video
                  </button>
                  <input 
                    id="video-camera-input"
                    type="file" 
                    accept="video/*" 
                    capture="environment" 
                    className="hidden"
                    onChange={(e) => {
                      if (e.target.files && e.target.files.length > 0) {
                        onDrop(Array.from(e.target.files));
                      }
                    }}
                  />
                </div>
              </div>
            )}
          </div>

          {error && (
            <div className="p-4 bg-rose-500/10 border border-rose-500/20 rounded-xl text-rose-400 text-sm">
              {error}
            </div>
          )}

          <div className="w-full">
            <label className="block text-xs text-zinc-400 mb-1 ml-1">Astrological Details (Optional)</label>
            <input
              type="text"
              placeholder="e.g., Taurus Ascendant, Jupiter in 2nd house..."
              value={astroDetails}
              onChange={(e) => setAstroDetails(e.target.value)}
              className="w-full bg-zinc-950/50 border border-zinc-800 rounded-lg px-4 py-3 text-sm text-zinc-200 focus:outline-none focus:border-amber-500/50 transition-colors"
            />
          </div>

          <button
            onClick={analyzeVideo}
            disabled={!file || analyzing}
            className="w-full py-4 bg-amber-500 hover:bg-amber-600 disabled:bg-zinc-800 disabled:text-zinc-500 text-zinc-950 font-medium rounded-xl transition-colors flex items-center justify-center gap-2 text-lg shadow-lg shadow-amber-500/20 disabled:shadow-none"
          >
            {analyzing ? (
              <><Loader2 className="w-6 h-6 animate-spin" /> Analyzing Video ({progress}%)...</>
            ) : (
              <><Play className="w-6 h-6" /> Analyze Walkthrough</>
            )}
          </button>
        </div>

        <div className="relative">
          <AnimatePresence mode="wait">
            {report ? (
              <motion.div
                key="report"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6 h-[600px] overflow-y-auto custom-scrollbar"
              >
                <div className="flex items-center gap-3 mb-6 pb-4 border-b border-zinc-800">
                  <FileText className="w-6 h-6 text-amber-500" />
                  <h2 className="text-xl font-serif text-amber-50">Vastu Video Analysis</h2>
                </div>
                <div className="prose prose-invert prose-amber max-w-none">
                  <div className="markdown-body">
                    <Markdown>{report}</Markdown>
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="bg-zinc-900/30 border border-zinc-800/50 border-dashed rounded-2xl p-6 h-[600px] flex flex-col items-center justify-center text-center"
              >
                <Video className="w-16 h-16 text-zinc-700 mb-4" />
                <h3 className="text-lg font-medium text-zinc-300 mb-2">Awaiting Video</h3>
                <p className="text-sm text-zinc-500 max-w-sm">
                  Upload a video walkthrough of your home or office. Our AI will analyze the layout, directions, and room placements to provide a detailed Vastu report.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
