import React, { useState, useEffect, useRef, useCallback } from 'react';
import { GoogleGenAI } from '@google/genai';
import { Camera, Mic, Compass, Sparkles, AlertCircle, CheckCircle2, RefreshCw, X, Play, Square, ArrowLeft, Download, Plus, FileText, User, Building2, MapPin } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { v4 as uuidv4 } from 'uuid';
import clsx from 'clsx';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

// Type definitions for Speech Recognition
declare global {
  interface Window {
    SpeechRecognition: any;
    webkitSpeechRecognition: any;
  }
}

export default function InstantAnalyzer() {
  // Project Details State
  const [clientName, setClientName] = useState('');
  const [projectType, setProjectType] = useState('');
  const [location, setLocation] = useState('');
  const [isSetupComplete, setIsSetupComplete] = useState(false);
  
  // Scans State
  const [scans, setScans] = useState<any[]>([]);
  const [reportId] = useState<string>(uuidv4());
  const [viewMode, setViewMode] = useState<'setup' | 'scanning' | 'compiled'>('setup');

  // Camera & Media State
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
  
  // Compass State
  const [heading, setHeading] = useState<number | null>(null);
  const [direction, setDirection] = useState<string>('Unknown');
  const [compassPermission, setCompassPermission] = useState<boolean | null>(null);
  
  // Voice State
  const [transcript, setTranscript] = useState<string>('');
  const [isRecording, setIsRecording] = useState(false);
  const recognitionRef = useRef<any>(null);

  // Analysis State
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [astroDetails, setAstroDetails] = useState('');
  const { user } = useAuth();
  const compiledReportRef = useRef<HTMLDivElement>(null);

  // Initialize Camera
  const startCamera = useCallback(async () => {
    try {
      const newStream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: 'environment' } 
      });
      setStream(prevStream => {
        if (prevStream) {
          prevStream.getTracks().forEach(track => track.stop());
        }
        return newStream;
      });
      setHasCameraPermission(true);
      if (videoRef.current) {
        videoRef.current.srcObject = newStream;
      }
    } catch (err) {
      console.error("Camera error:", err);
      setHasCameraPermission(false);
      setError("Camera access denied or unavailable.");
    }
  }, []);

  // Initialize Compass
  const requestCompassPermission = async () => {
    try {
      if (typeof (DeviceOrientationEvent as any).requestPermission === 'function') {
        const permissionState = await (DeviceOrientationEvent as any).requestPermission();
        if (permissionState === 'granted') {
          setCompassPermission(true);
          window.addEventListener('deviceorientation', handleOrientation, true);
        } else {
          setCompassPermission(false);
          setError("Compass permission denied.");
        }
      } else {
        setCompassPermission(true);
        window.addEventListener('deviceorientationabsolute', handleOrientation, true);
        window.addEventListener('deviceorientation', handleOrientation, true);
      }
    } catch (err) {
      console.error("Compass error:", err);
      setCompassPermission(false);
    }
  };

  const handleOrientation = (event: any) => {
    let alpha = null;
    if (event.webkitCompassHeading) {
      alpha = event.webkitCompassHeading;
    } else if (event.absolute && event.alpha !== null) {
      alpha = 360 - event.alpha;
    } else if (event.alpha !== null) {
      alpha = 360 - event.alpha;
    }

    if (alpha !== null) {
      setHeading(Math.round(alpha));
      setDirection(getDirectionFromHeading(alpha));
    }
  };

  const getDirectionFromHeading = (heading: number) => {
    const directions = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
    const index = Math.round((heading % 360) / 22.5);
    return directions[index % 16];
  };

  useEffect(() => {
    if (viewMode === 'scanning' && !capturedImage) {
      startCamera();
    }
  }, [viewMode, capturedImage, startCamera]);

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.continuous = true;
      recognition.interimResults = true;
      
      recognition.onresult = (event: any) => {
        let currentTranscript = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          currentTranscript += event.results[i][0].transcript;
        }
        setTranscript(prev => prev + ' ' + currentTranscript);
      };
      
      recognition.onerror = (event: any) => {
        console.error("Speech recognition error", event.error);
        setIsRecording(false);
      };

      recognitionRef.current = recognition;
    }
  }, []);

  const toggleRecording = () => {
    if (isRecording) {
      recognitionRef.current?.stop();
      setIsRecording(false);
    } else {
      setTranscript('');
      recognitionRef.current?.start();
      setIsRecording(true);
    }
  };

  useEffect(() => {
    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
      window.removeEventListener('deviceorientation', handleOrientation, true);
      window.removeEventListener('deviceorientationabsolute', handleOrientation, true);
      recognitionRef.current?.stop();
    };
  }, [stream]);

  const handleSetupComplete = () => {
    if (!clientName || !projectType || !location) {
      setError("Please fill in all project details.");
      return;
    }
    setError(null);
    setIsSetupComplete(true);
    setViewMode('scanning');
  };

  const captureAndAnalyze = async () => {
    if (!videoRef.current || !canvasRef.current) return;
    if (!user) {
      setError("Please sign in to generate and save reports.");
      return;
    }

    const video = videoRef.current;
    const canvas = canvasRef.current;
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    const base64Image = canvas.toDataURL('image/jpeg', 0.8);
    setCapturedImage(base64Image);
    
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
    }

    setLoading(true);
    setError(null);

    try {
      const base64String = base64Image.split(',')[1];
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

      const prompt = `
        Analyze this image based on Modern Advanced Vastu principles (including MahaVastu, 16 zones, 5 elements balancing, and space alchemy) AND Astro-Vastu.
        The user is currently facing ${direction} (${heading}°).
        ${transcript ? `The user also provided this additional context via voice: "${transcript}"` : ''}
        ${astroDetails ? `The occupant's astrological details are: "${astroDetails}". Please correlate the Vastu observations with their astrological chart.` : ''}
        
        Provide a structured JSON response with the following format exactly:
        {
          "title": "A short title for the analysis (e.g., 'South-East Kitchen Analysis')",
          "analysis": "A detailed paragraph explaining the Vastu compliance of the captured space using modern advanced Vastu and Astro-Vastu concepts, taking into account the direction they are facing.",
          "defects": ["List of 1-3 specific Vastu defects found in the image based on the direction (e.g., water element in fire zone)"],
          "remedies": [
            {
              "defect": "Specific Vastu defect",
              "remedy": "Name of the remedy",
              "steps": ["Step 1: Action...", "Step 2: Action..."]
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
            { inlineData: { data: base64String, mimeType: 'image/jpeg' } },
            { text: prompt }
          ]
        },
        config: {
          responseMimeType: 'application/json',
        }
      });

      const jsonStr = response.text?.trim() || '{}';
      const analysisData = JSON.parse(jsonStr);

      const newScan = {
        id: uuidv4(),
        image: base64Image,
        direction,
        heading,
        transcript,
        ...analysisData
      };

      const updatedScans = [...scans, newScan];
      setScans(updatedScans);
      setResult(newScan);

      setLoading(false);
    } catch (err: any) {
      console.error("Error analyzing image", err);
      setError("Failed to analyze the image. Please try again.");
      setLoading(false);
    }
  };

  const resetForNextScan = () => {
    setCapturedImage(null);
    setResult(null);
    setError(null);
    setTranscript('');
    startCamera();
  };

  const downloadPDF = async () => {
    if (!compiledReportRef.current) return;
    
    try {
      const canvas = await html2canvas(compiledReportRef.current, {
        scale: 2,
        useCORS: true,
        logging: false
      });
      
      const imgData = canvas.toDataURL('image/jpeg', 1.0);
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4'
      });
      
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
      
      pdf.addImage(imgData, 'JPEG', 0, 0, pdfWidth, pdfHeight);
      pdf.save(`Instant_Vastu_Report_${clientName.replace(/\s+/g, '_')}.pdf`);
    } catch (err) {
      console.error('Error generating PDF:', err);
    }
  };

  if (viewMode === 'setup') {
    return (
      <div className="max-w-xl mx-auto mt-10">
        <div className="mb-6">
          <Link to="/" className="inline-flex items-center text-sm text-zinc-400 hover:text-amber-500 transition-colors">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Dashboard
          </Link>
        </div>
        <div className="bg-zinc-900/80 backdrop-blur-xl border border-zinc-800 rounded-3xl p-8 shadow-2xl">
          <div className="w-16 h-16 rounded-full bg-amber-500/20 flex items-center justify-center mb-6 mx-auto">
            <Camera className="w-8 h-8 text-amber-400" />
          </div>
          <h1 className="text-3xl font-serif text-amber-50 text-center mb-2">Instant Analyzer</h1>
          <p className="text-zinc-400 text-center mb-8">Enter project details to start your cosmic scanning session.</p>
          
          <div className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-zinc-400 mb-1 flex items-center gap-2">
                <User className="w-4 h-4" /> Client Name
              </label>
              <input 
                type="text" 
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                placeholder="e.g., John Doe"
                className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 text-zinc-200 focus:outline-none focus:border-amber-500/50"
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
                className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 text-zinc-200 focus:outline-none focus:border-amber-500/50"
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
                className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 text-zinc-200 focus:outline-none focus:border-amber-500/50"
              />
            </div>

            {error && (
              <div className="p-4 bg-rose-500/10 border border-rose-500/20 rounded-xl flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                <p className="text-sm text-rose-400">{error}</p>
              </div>
            )}

            <button
              onClick={handleSetupComplete}
              className="w-full py-3.5 px-4 bg-amber-500 hover:bg-amber-400 text-zinc-950 font-medium rounded-xl transition-colors flex items-center justify-center gap-2 mt-4"
            >
              <Camera className="w-5 h-5" />
              Start Scanning
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (viewMode === 'compiled') {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-6 print:hidden">
          <button 
            onClick={() => setViewMode('scanning')}
            className="inline-flex items-center text-sm text-zinc-400 hover:text-amber-500 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Scanner
          </button>
          <button
            onClick={downloadPDF}
            className="flex items-center gap-2 px-4 py-2 bg-amber-500 text-zinc-950 font-medium rounded-lg hover:bg-amber-400 transition-colors"
          >
            <Download className="w-4 h-4" />
            Download Compiled Report
          </button>
        </div>

        <div ref={compiledReportRef} className="bg-zinc-900/80 backdrop-blur-xl border border-zinc-800 rounded-3xl p-8 shadow-2xl print:bg-white print:border-none print:shadow-none print:text-black">
          <div className="text-center mb-10 pb-8 border-b border-zinc-800 print:border-gray-300">
            <h1 className="text-4xl font-serif text-amber-50 print:text-black mb-4">Compiled Vastu Report</h1>
            <div className="flex flex-wrap justify-center gap-6 text-sm text-zinc-400 print:text-gray-600">
              <span className="flex items-center gap-2"><User className="w-4 h-4" /> {clientName}</span>
              <span className="flex items-center gap-2"><Building2 className="w-4 h-4" /> {projectType}</span>
              <span className="flex items-center gap-2"><MapPin className="w-4 h-4" /> {location}</span>
            </div>
          </div>

          <div className="space-y-16">
            {scans.map((scan, index) => (
              <div key={scan.id} className="space-y-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-10 h-10 rounded-full bg-amber-500/20 flex items-center justify-center text-amber-500 font-bold print:bg-amber-100">
                    {index + 1}
                  </div>
                  <div>
                    <h2 className="text-2xl font-serif text-zinc-100 print:text-black">{scan.title}</h2>
                    <p className="text-sm text-zinc-500 print:text-gray-500">Facing: {scan.direction} ({scan.heading}°)</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="md:col-span-1">
                    <img src={scan.image} alt={scan.title} className="w-full rounded-xl border border-zinc-800 print:border-gray-300" />
                    {scan.transcript && (
                      <div className="mt-4 p-3 bg-zinc-950/50 rounded-lg border border-zinc-800/50 print:bg-gray-50 print:border-gray-200">
                        <p className="text-xs text-zinc-500 mb-1">Voice Note:</p>
                        <p className="text-sm text-zinc-300 italic print:text-gray-700">"{scan.transcript}"</p>
                      </div>
                    )}
                  </div>
                  
                  <div className="md:col-span-2 space-y-6">
                    <div>
                      <h3 className="text-sm font-medium text-amber-400 mb-2">Analysis</h3>
                      <p className="text-sm text-zinc-300 leading-relaxed print:text-black">{scan.analysis}</p>
                    </div>

                    <div>
                      <h3 className="text-sm font-medium text-rose-400 flex items-center gap-2 mb-3">
                        <AlertCircle className="w-4 h-4" /> Defects
                      </h3>
                      <ul className="space-y-2">
                        {scan.defects?.map((defect: string, i: number) => (
                          <li key={i} className="text-sm text-zinc-300 flex items-start gap-2 bg-rose-500/5 p-3 rounded-xl border border-rose-500/10 print:bg-transparent print:border-gray-200 print:text-black">
                            <span className="w-1.5 h-1.5 rounded-full bg-rose-500/50 mt-1.5 shrink-0 print:bg-red-500" />
                            {defect}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h3 className="text-sm font-medium text-emerald-400 flex items-center gap-2 mb-3">
                        <CheckCircle2 className="w-4 h-4" /> Step-by-Step Remedies
                      </h3>
                      <ul className="space-y-4">
                        {scan.remedies?.map((remedy: any, i: number) => (
                          <li key={i} className="bg-emerald-500/5 p-4 rounded-xl border border-emerald-500/10 print:bg-transparent print:border-gray-200">
                            <div className="flex items-start gap-3 mb-2">
                              <span className="text-emerald-500 text-xs mt-1 shrink-0">✦</span>
                              <div>
                                <h4 className="text-sm font-medium text-emerald-400 print:text-green-700">{remedy.remedy}</h4>
                                {remedy.defect && <p className="text-xs text-zinc-500 mt-0.5 print:text-gray-500">For: {remedy.defect}</p>}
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
                </div>
                
                {index < scans.length - 1 && <hr className="border-zinc-800 print:border-gray-300" />}
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto h-[calc(100vh-8rem)] flex flex-col">
      <div className="flex justify-between items-center mb-6 shrink-0">
        <div>
          <Link to="/" className="inline-flex items-center text-sm text-zinc-400 hover:text-amber-500 transition-colors mb-2">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Dashboard
          </Link>
          <h1 className="text-2xl font-serif text-amber-50">Instant Scanner</h1>
        </div>
        {scans.length > 0 && (
          <button 
            onClick={() => setViewMode('compiled')}
            className="flex items-center gap-2 px-4 py-2 bg-amber-500 text-zinc-950 font-medium rounded-lg hover:bg-amber-400 transition-colors"
          >
            <FileText className="w-4 h-4" />
            View Compiled ({scans.length})
          </button>
        )}
      </div>

      <div className="flex-1 relative rounded-3xl overflow-hidden bg-zinc-950 border border-zinc-800 shadow-2xl flex flex-col">
        {/* Main View Area */}
        <div className="flex-1 relative overflow-hidden flex items-center justify-center bg-black">
          {!capturedImage ? (
            <>
              {hasCameraPermission === false ? (
                <div className="text-center p-6">
                  <Camera className="w-12 h-12 text-zinc-600 mx-auto mb-4" />
                  <p className="text-zinc-400 mb-4">Camera access is required for instant analysis.</p>
                  <button onClick={startCamera} className="px-6 py-2 bg-amber-500 text-zinc-950 rounded-full font-medium">
                    Enable Camera
                  </button>
                </div>
              ) : (
                <video 
                  ref={videoRef} 
                  autoPlay 
                  playsInline 
                  muted 
                  className="absolute inset-0 w-full h-full object-cover"
                  onLoadedMetadata={() => videoRef.current?.play()}
                />
              )}
              <canvas ref={canvasRef} className="hidden" />

              {/* Overlays */}
              {stream && (
                <div className="absolute inset-0 pointer-events-none flex flex-col justify-between p-6">
                  {/* Top Bar: Compass */}
                  <div className="flex justify-between items-start">
                    <div className="bg-zinc-950/60 backdrop-blur-md border border-zinc-800/50 rounded-2xl p-3 flex items-center gap-3 pointer-events-auto">
                      <div className="w-10 h-10 rounded-full bg-zinc-900 flex items-center justify-center relative">
                        <Compass className="w-6 h-6 text-amber-500" style={{ transform: `rotate(${-(heading || 0)}deg)` }} />
                      </div>
                      <div>
                        {compassPermission === null ? (
                          <button onClick={requestCompassPermission} className="text-xs text-amber-400 font-medium">
                            Enable Compass
                          </button>
                        ) : (
                          <>
                            <div className="text-xl font-bold text-zinc-100 leading-none">{direction}</div>
                            <div className="text-xs text-zinc-400">{heading !== null ? `${heading}°` : 'Calibrating...'}</div>
                          </>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Bottom Bar: Voice & Capture */}
                  <div className="flex flex-col gap-4 items-center pointer-events-auto w-full max-w-sm mx-auto">
                    {/* Transcript Bubble */}
                    <AnimatePresence>
                      {transcript && (
                        <motion.div 
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 20 }}
                          className="bg-zinc-950/80 backdrop-blur-md border border-zinc-800 text-zinc-200 text-sm p-4 rounded-2xl w-full text-center shadow-lg"
                        >
                          "{transcript}"
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <div className="flex items-center gap-6 bg-zinc-950/60 backdrop-blur-md border border-zinc-800/50 p-4 rounded-full">
                      <button 
                        onClick={toggleRecording}
                        className={clsx(
                          "w-12 h-12 rounded-full flex items-center justify-center transition-all",
                          isRecording 
                            ? "bg-rose-500/20 text-rose-500 border border-rose-500/50 animate-pulse" 
                            : "bg-zinc-800 text-zinc-400 hover:text-zinc-200"
                        )}
                      >
                        {isRecording ? <Square className="w-5 h-5 fill-current" /> : <Mic className="w-5 h-5" />}
                      </button>

                      <button 
                        onClick={captureAndAnalyze}
                        disabled={!stream}
                        className="w-16 h-16 rounded-full border-4 border-amber-500/30 flex items-center justify-center p-1 group disabled:opacity-50"
                      >
                        <div className="w-full h-full bg-amber-500 rounded-full group-hover:scale-95 transition-transform flex items-center justify-center shadow-[0_0_20px_rgba(245,158,11,0.4)]">
                          <Sparkles className="w-6 h-6 text-zinc-950" />
                        </div>
                      </button>

                      <div className="w-12 h-12" /> {/* Spacer for balance */}
                    </div>
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="relative w-full h-full">
              <img src={capturedImage} alt="Captured" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-zinc-950/80 backdrop-blur-sm flex flex-col items-center justify-center p-6">
                {loading ? (
                  <div className="text-center">
                    <div className="w-20 h-20 rounded-full border-4 border-amber-500/20 border-t-amber-500 animate-spin mx-auto mb-6" />
                    <h3 className="text-xl font-medium text-amber-50 mb-2">Analyzing Cosmic Energies...</h3>
                    <p className="text-zinc-400 text-sm max-w-xs mx-auto">
                      Processing image, direction ({direction}), and your voice notes.
                    </p>
                  </div>
                ) : result ? (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="w-full max-w-2xl bg-zinc-900 border border-zinc-800 rounded-2xl p-6 shadow-2xl max-h-full overflow-y-auto custom-scrollbar"
                  >
                    <div className="flex justify-between items-start mb-6 pb-6 border-b border-zinc-800">
                      <div>
                        <h2 className="text-2xl font-serif text-amber-50">{result.title}</h2>
                        <p className="text-sm text-zinc-400 mt-1">Facing: {direction} ({heading}°)</p>
                      </div>
                      <button onClick={resetForNextScan} className="p-2 bg-zinc-800 hover:bg-zinc-700 rounded-full text-zinc-400 transition-colors">
                        <X className="w-5 h-5" />
                      </button>
                    </div>

                    <div className="space-y-6">
                      <div>
                        <h3 className="text-sm font-medium text-zinc-300 mb-2">Analysis</h3>
                        <p className="text-sm text-zinc-400 leading-relaxed bg-zinc-950/50 p-4 rounded-xl border border-zinc-800/50">
                          {result.analysis}
                        </p>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <h3 className="text-sm font-medium text-rose-400 flex items-center gap-2 mb-3">
                            <AlertCircle className="w-4 h-4" /> Defects
                          </h3>
                          <ul className="space-y-2">
                            {result.defects?.map((defect: string, i: number) => (
                              <li key={i} className="text-sm text-zinc-300 flex items-start gap-2 bg-rose-500/5 p-3 rounded-xl border border-rose-500/10">
                                <span className="w-1.5 h-1.5 rounded-full bg-rose-500/50 mt-1.5 shrink-0" />
                                {defect}
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="md:col-span-2">
                          <h3 className="text-sm font-medium text-emerald-400 flex items-center gap-2 mb-3">
                            <CheckCircle2 className="w-4 h-4" /> Step-by-Step Remedies
                          </h3>
                          <ul className="space-y-4">
                            {result.remedies?.map((remedy: any, i: number) => (
                              <li key={i} className="bg-emerald-500/5 p-4 rounded-xl border border-emerald-500/10">
                                <div className="flex items-start gap-3 mb-2">
                                  <span className="text-emerald-500 text-xs mt-1 shrink-0">✦</span>
                                  <div>
                                    <h4 className="text-sm font-medium text-emerald-400">{remedy.remedy}</h4>
                                    {remedy.defect && <p className="text-xs text-zinc-500 mt-0.5">For: {remedy.defect}</p>}
                                  </div>
                                </div>
                                <ol className="list-decimal list-inside space-y-1 ml-6 text-sm text-zinc-300">
                                  {remedy.steps?.map((step: string, j: number) => (
                                    <li key={j} className="leading-relaxed">{step}</li>
                                  ))}
                                </ol>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <div className="flex gap-4 pt-4 border-t border-zinc-800">
                        <button 
                          onClick={resetForNextScan}
                          className="flex-1 py-3 bg-zinc-800 hover:bg-zinc-700 text-zinc-200 font-medium rounded-xl transition-colors flex items-center justify-center gap-2"
                        >
                          <Plus className="w-5 h-5" />
                          Add Another Scan
                        </button>
                        <button 
                          onClick={() => setViewMode('compiled')}
                          className="flex-1 py-3 bg-amber-500 hover:bg-amber-400 text-zinc-950 font-medium rounded-xl transition-colors flex items-center justify-center gap-2"
                        >
                          <FileText className="w-5 h-5" />
                          View Compiled ({scans.length})
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ) : error ? (
                  <div className="text-center">
                    <AlertCircle className="w-12 h-12 text-rose-500 mx-auto mb-4" />
                    <p className="text-rose-400 mb-6">{error}</p>
                    <button onClick={resetForNextScan} className="px-6 py-2 bg-zinc-800 text-zinc-200 rounded-full font-medium flex items-center gap-2 mx-auto">
                      <RefreshCw className="w-4 h-4" /> Try Again
                    </button>
                  </div>
                ) : null}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
