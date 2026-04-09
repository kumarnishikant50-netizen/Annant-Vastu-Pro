import React, { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { GoogleGenAI } from '@google/genai';
import { motion, AnimatePresence } from 'motion/react';
import { Hand, Upload, Camera, ArrowLeft, Loader2, Sparkles, AlertCircle, CheckCircle2, Download } from 'lucide-react';
import { Link } from 'react-router-dom';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
import { useAuth } from '../contexts/AuthContext';
import { v4 as uuidv4 } from 'uuid';

export default function PalmReader() {
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [result, setResult] = useState<any | null>(null);
  const [error, setError] = useState<string | null>(null);
  const { user } = useAuth();

  const downloadPDF = async () => {
    const element = document.getElementById('palm-report');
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
      pdf.save(`Palm_Reading_Report.pdf`);
    } catch (error) {
      console.error('Error generating PDF', error);
    } finally {
      setDownloading(false);
    }
  };

  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      const selectedFile = acceptedFiles[0];
      setFile(selectedFile);
      setPreviewUrl(URL.createObjectURL(selectedFile));
      setResult(null);
      setError(null);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.webp']
    },
    maxFiles: 1
  });

  const analyzePalm = async () => {
    if (!file) return;
    if (!user) {
      setError("Please sign in to generate and save reports.");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      // Convert image to base64
      const reader = new FileReader();
      const base64Promise = new Promise<string>((resolve, reject) => {
        reader.onload = () => resolve(reader.result as string);
        reader.onerror = reject;
      });
      reader.readAsDataURL(file);
      const base64DataUrl = await base64Promise;
      const base64Data = base64DataUrl.split(',')[1];

      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

      const prompt = `
        Act as an expert Palmist (Chiromancer). Analyze this image of a human palm in high detail.
        Identify the major lines, minor lines, mounts, and finger shapes.
        
        Provide a structured JSON response exactly matching this format:
        {
          "overallReading": "A comprehensive summary of the person's character and future prospects.",
          "majorLines": {
            "lifeLine": "Analysis of the Life Line (vitality, life path, major changes).",
            "headLine": "Analysis of the Head Line (intellect, thought process, career).",
            "heartLine": "Analysis of the Heart Line (emotions, relationships).",
            "fateLine": "Analysis of the Fate Line (destiny, career path, if visible)."
          },
          "minorLines": {
            "sunLine": "Analysis of the Sun/Apollo Line (success, fame, if visible).",
            "healthLine": "Analysis of the Health/Mercury Line (if visible).",
            "marriageLines": "Analysis of relationship/marriage lines (if visible)."
          },
          "mounts": [
            { "name": "e.g., Mount of Venus", "prominence": "High/Normal/Low", "meaning": "What it signifies" }
          ],
          "fingers": "Analysis of finger length, shape, and what it means for their personality.",
          "specialMarks": ["List of 1-3 special marks identified (e.g., star on Jupiter mount, trident)"]
        }
      `;

      const response = await ai.models.generateContent({
        model: 'gemini-3.1-pro-preview', // Pro model for complex image analysis
        contents: {
          parts: [
            { inlineData: { data: base64Data, mimeType: file.type } },
            { text: prompt }
          ]
        },
        config: {
          responseMimeType: 'application/json',
        }
      });

      const jsonStr = response.text?.trim() || '{}';
      const analysisData = JSON.parse(jsonStr);
      
      setResult(analysisData);
    } catch (err: any) {
      console.error("Error analyzing palm", err);
      setError("Failed to analyze the palm image. Please ensure the image is clear and well-lit.");
    } finally {
      setLoading(false);
    }
  };

  const resetAnalyzer = () => {
    setFile(null);
    setPreviewUrl(null);
    setResult(null);
    setError(null);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <div className="text-center mb-10">
        <Link to="/" className="inline-flex items-center text-sm text-zinc-400 hover:text-amber-500 transition-colors mb-4">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Dashboard
        </Link>
        <h1 className="text-3xl font-serif text-amber-50 mb-2">AI Palm Reader</h1>
        <p className="text-zinc-400">Upload a clear photo of your palm for an instant Chiromancy reading</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left: Upload & Preview */}
        <div className="space-y-6">
          {!file ? (
            <div 
              {...getRootProps()} 
              className={`border-2 border-dashed rounded-2xl p-12 text-center cursor-pointer transition-all duration-300 flex flex-col items-center justify-center min-h-[400px]
                ${isDragActive ? 'border-amber-500 bg-amber-500/10' : 'border-zinc-700 hover:border-amber-500/50 hover:bg-zinc-900/50'}`}
            >
              <input {...getInputProps()} />
              <div className="w-16 h-16 rounded-full bg-zinc-800 flex items-center justify-center mb-4 shadow-inner">
                <Hand className="w-8 h-8 text-amber-500" />
              </div>
              <h3 className="text-xl font-medium text-zinc-200 mb-2">Upload Palm Photo</h3>
              <p className="text-zinc-500 text-sm max-w-xs mx-auto mb-6">
                Take a clear, well-lit photo of your dominant hand's palm.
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
            </div>
          ) : (
            <div className="relative rounded-2xl overflow-hidden border border-zinc-800 bg-zinc-900/50 p-4">
              <div className="relative w-full rounded-xl overflow-hidden bg-zinc-950 min-h-[400px] flex items-center justify-center">
                <img src={previewUrl!} alt="Palm Preview" className="max-w-full max-h-[400px] object-contain rounded-lg" />
                
                {/* Scanning Animation Overlay */}
                {loading && (
                  <>
                    <motion.div 
                      initial={{ top: 0 }}
                      animate={{ top: '100%' }}
                      transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                      className="absolute left-0 right-0 h-1 bg-amber-500 shadow-[0_0_20px_rgba(245,158,11,0.8)] z-10"
                    />
                    <div className="absolute inset-0 bg-zinc-950/60 backdrop-blur-[2px] z-0 flex items-center justify-center">
                      <div className="bg-zinc-900/90 px-6 py-3 rounded-full border border-amber-500/30 flex items-center gap-3 shadow-2xl">
                        <Sparkles className="w-5 h-5 text-amber-400 animate-pulse" />
                        <span className="text-amber-50 font-medium tracking-wide">Reading Palm Lines...</span>
                      </div>
                    </div>
                  </>
                )}
              </div>
              
              <div className="mt-4 flex gap-3">
                <button 
                  onClick={resetAnalyzer}
                  disabled={loading}
                  className="flex-1 py-3 px-4 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 rounded-xl font-medium transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  Upload Different
                </button>
                {!result && (
                  <button 
                    onClick={analyzePalm}
                    disabled={loading}
                    className="flex-[2] py-3 px-4 bg-amber-500 hover:bg-amber-600 text-zinc-950 rounded-xl font-medium transition-colors disabled:opacity-50 flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(245,158,11,0.2)]"
                  >
                    <Sparkles className="w-4 h-4" /> Read My Palm
                  </button>
                )}
              </div>
            </div>
          )}

          {error && (
            <div className="p-4 bg-rose-500/10 border border-rose-500/20 rounded-xl text-rose-400 text-sm flex items-start gap-2">
              <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
              <p>{error}</p>
            </div>
          )}
        </div>

        {/* Right: Results */}
        <div className="h-full">
          <AnimatePresence mode="wait">
            {!result && !loading && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="h-full min-h-[400px] border-2 border-dashed border-zinc-800 rounded-2xl flex flex-col items-center justify-center text-zinc-500 p-8 text-center"
              >
                <Hand className="w-12 h-12 mb-4 opacity-20" />
                <p>Upload a photo of your palm to reveal insights about your life, intellect, emotions, and destiny.</p>
              </motion.div>
            )}

            {result && !loading && (
              <div className="h-full flex flex-col space-y-4">
                <div className="flex justify-end">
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
                  id="palm-report"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="bg-zinc-900/50 border border-zinc-800 rounded-2xl overflow-hidden flex-grow flex flex-col"
                >
                  <div className="p-6 border-b border-zinc-800 bg-zinc-950/50">
                    <h2 className="text-xl font-serif text-amber-50 flex items-center gap-2">
                      <Sparkles className="w-5 h-5 text-amber-500" /> Detailed Palmistry Reading
                    </h2>
                  </div>

                  <div className="p-6 space-y-8 overflow-y-auto custom-scrollbar flex-grow bg-[#09090b]">
                    {/* Overall Reading */}
                    <div className="bg-amber-500/5 border border-amber-500/20 rounded-xl p-5">
                      <h3 className="text-sm font-medium text-amber-500 mb-2 uppercase tracking-wider">Overall Reading</h3>
                      <p className="text-zinc-300 text-sm leading-relaxed">
                        {result.overallReading}
                      </p>
                    </div>

                    {/* Major Lines */}
                    <div className="space-y-4">
                      <h3 className="text-lg font-medium text-zinc-100 border-b border-zinc-800 pb-2">Major Lines</h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="bg-zinc-950/50 border border-zinc-800/50 p-4 rounded-xl">
                          <h4 className="text-sm font-medium text-rose-400 mb-1">Life Line</h4>
                          <p className="text-xs text-zinc-400 leading-relaxed">{result.majorLines?.lifeLine}</p>
                        </div>
                        <div className="bg-zinc-950/50 border border-zinc-800/50 p-4 rounded-xl">
                          <h4 className="text-sm font-medium text-blue-400 mb-1">Head Line</h4>
                          <p className="text-xs text-zinc-400 leading-relaxed">{result.majorLines?.headLine}</p>
                        </div>
                        <div className="bg-zinc-950/50 border border-zinc-800/50 p-4 rounded-xl">
                          <h4 className="text-sm font-medium text-emerald-400 mb-1">Heart Line</h4>
                          <p className="text-xs text-zinc-400 leading-relaxed">{result.majorLines?.heartLine}</p>
                        </div>
                        <div className="bg-zinc-950/50 border border-zinc-800/50 p-4 rounded-xl">
                          <h4 className="text-sm font-medium text-purple-400 mb-1">Fate Line</h4>
                          <p className="text-xs text-zinc-400 leading-relaxed">{result.majorLines?.fateLine}</p>
                        </div>
                      </div>
                    </div>

                    {/* Minor Lines */}
                    <div className="space-y-4">
                      <h3 className="text-lg font-medium text-zinc-100 border-b border-zinc-800 pb-2">Minor Lines</h3>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div className="bg-zinc-950/50 border border-zinc-800/50 p-4 rounded-xl">
                          <h4 className="text-sm font-medium text-amber-400 mb-1">Sun Line</h4>
                          <p className="text-xs text-zinc-400 leading-relaxed">{result.minorLines?.sunLine}</p>
                        </div>
                        <div className="bg-zinc-950/50 border border-zinc-800/50 p-4 rounded-xl">
                          <h4 className="text-sm font-medium text-teal-400 mb-1">Health Line</h4>
                          <p className="text-xs text-zinc-400 leading-relaxed">{result.minorLines?.healthLine}</p>
                        </div>
                        <div className="bg-zinc-950/50 border border-zinc-800/50 p-4 rounded-xl">
                          <h4 className="text-sm font-medium text-pink-400 mb-1">Marriage Lines</h4>
                          <p className="text-xs text-zinc-400 leading-relaxed">{result.minorLines?.marriageLines}</p>
                        </div>
                      </div>
                    </div>

                    {/* Mounts & Fingers */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <h3 className="text-lg font-medium text-zinc-100 border-b border-zinc-800 pb-2">Mounts</h3>
                        <ul className="space-y-3">
                          {result.mounts?.map((mount: any, idx: number) => (
                            <li key={idx} className="bg-zinc-950/50 border border-zinc-800/50 p-3 rounded-xl">
                              <div className="flex justify-between items-center mb-1">
                                <span className="text-sm font-medium text-zinc-200">{mount.name}</span>
                                <span className="text-xs px-2 py-0.5 rounded-full bg-zinc-800 text-amber-400">{mount.prominence}</span>
                              </div>
                              <p className="text-xs text-zinc-400">{mount.meaning}</p>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="space-y-4">
                        <h3 className="text-lg font-medium text-zinc-100 border-b border-zinc-800 pb-2">Fingers Analysis</h3>
                        <div className="bg-zinc-950/50 border border-zinc-800/50 p-4 rounded-xl">
                          <p className="text-sm text-zinc-300 leading-relaxed">{result.fingers}</p>
                        </div>
                      </div>
                    </div>

                    {/* Special Marks */}
                    {result.specialMarks && result.specialMarks.length > 0 && (
                      <div className="pt-4 border-t border-zinc-800/50">
                        <h3 className="text-lg font-medium text-zinc-100 mb-3">Special Marks</h3>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {result.specialMarks.map((mark: string, idx: number) => (
                            <li key={idx} className="flex items-start gap-3 text-sm text-zinc-300 bg-zinc-950/50 p-3 rounded-xl border border-zinc-800/50">
                              <CheckCircle2 className="w-4 h-4 text-amber-500 mt-0.5 flex-shrink-0" />
                              {mark}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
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
