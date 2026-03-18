import React, { useState, useEffect, useRef, useCallback } from 'react';
import { db } from '../firebase';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { GoogleGenAI } from '@google/genai';
import { Camera, Mic, Compass, Sparkles, AlertCircle, CheckCircle2, RefreshCw, X, Play, Square, ArrowLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { v4 as uuidv4 } from 'uuid';
import clsx from 'clsx';
import { Link } from 'react-router-dom';

// Type definitions for Speech Recognition
declare global {
  interface Window {
    SpeechRecognition: any;
    webkitSpeechRecognition: any;
  }
}

export default function InstantAnalyzer() {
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

  // Initialize Camera
  const startCamera = useCallback(async () => {
    try {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
      const newStream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: 'environment' } 
      });
      setStream(newStream);
      setHasCameraPermission(true);
      if (videoRef.current) {
        videoRef.current.srcObject = newStream;
      }
    } catch (err) {
      console.error("Camera error:", err);
      setHasCameraPermission(false);
      setError("Camera access denied or unavailable.");
    }
  }, [stream]);

  // Initialize Compass
  const requestCompassPermission = async () => {
    try {
      // iOS 13+ requires explicit permission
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
        // Non-iOS 13+ devices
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
      // iOS
      alpha = event.webkitCompassHeading;
    } else if (event.absolute && event.alpha !== null) {
      // Android
      alpha = 360 - event.alpha;
    } else if (event.alpha !== null) {
      // Fallback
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

  // Initialize Speech Recognition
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

  // Cleanup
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

  const captureAndAnalyze = async () => {
    if (!videoRef.current || !canvasRef.current) return;

    // Capture Image
    const video = videoRef.current;
    const canvas = canvasRef.current;
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    const base64Image = canvas.toDataURL('image/jpeg', 0.8);
    setCapturedImage(base64Image);
    
    // Stop camera stream to save battery while analyzing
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
        Analyze this image based on Vastu Shastra principles.
        The user is currently facing ${direction} (${heading}°).
        ${transcript ? `The user also provided this additional context via voice: "${transcript}"` : ''}
        
        Provide a structured JSON response with the following format exactly:
        {
          "title": "A short title for the analysis (e.g., 'South-East Kitchen Analysis')",
          "analysis": "A detailed paragraph explaining the Vastu compliance of the captured space, taking into account the direction they are facing.",
          "defects": ["List of 1-3 specific Vastu defects found in the image based on the direction"],
          "remedies": ["List of 1-3 practical remedies for the identified defects"]
        }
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

      // Save to Firestore
      const reportId = uuidv4();
      await setDoc(doc(db, 'reports', reportId), {
        id: reportId,
        userId: 'anonymous',
        title: analysisData.title || 'Instant Vastu Analysis',
        analysis: analysisData.analysis || 'Analysis completed.',
        defects: analysisData.defects || [],
        remedies: analysisData.remedies || [],
        type: 'instant',
        direction: direction,
        heading: heading,
        transcript: transcript,
        createdAt: serverTimestamp()
      });

      setResult(analysisData);
      setLoading(false);
    } catch (err: any) {
      console.error("Error analyzing image", err);
      setError("Failed to analyze the image. Please try again.");
      setLoading(false);
    }
  };

  const resetAnalyzer = () => {
    setCapturedImage(null);
    setResult(null);
    setError(null);
    setTranscript('');
    startCamera();
  };

  return (
    <div className="max-w-4xl mx-auto h-[calc(100vh-8rem)] flex flex-col">
      <div className="text-center mb-6 shrink-0">
        <Link to="/" className="inline-flex items-center text-sm text-zinc-400 hover:text-amber-500 transition-colors mb-4">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Dashboard
        </Link>
        <h1 className="text-3xl font-serif text-amber-50 mb-2">Instant Vastu Analyzer</h1>
        <p className="text-zinc-400">Point your camera, speak your query, and get real-time cosmic insights.</p>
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
                  <div className="flex flex-col gap-4 items-center pointer-events-auto">
                    {/* Transcript Bubble */}
                    <AnimatePresence>
                      {transcript && (
                        <motion.div 
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 20 }}
                          className="bg-zinc-950/80 backdrop-blur-md border border-zinc-800 text-zinc-200 text-sm p-3 rounded-2xl max-w-xs text-center"
                        >
                          "{transcript}"
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <div className="flex items-center gap-6">
                      <button 
                        onClick={toggleRecording}
                        className={clsx(
                          "w-14 h-14 rounded-full flex items-center justify-center transition-all",
                          isRecording 
                            ? "bg-rose-500/20 text-rose-500 border border-rose-500/50 animate-pulse" 
                            : "bg-zinc-900/80 text-zinc-400 border border-zinc-700 hover:bg-zinc-800 backdrop-blur-md"
                        )}
                      >
                        {isRecording ? <Square className="w-6 h-6 fill-current" /> : <Mic className="w-6 h-6" />}
                      </button>

                      <button 
                        onClick={captureAndAnalyze}
                        disabled={!stream}
                        className="w-20 h-20 rounded-full border-4 border-amber-500/30 flex items-center justify-center p-1 group disabled:opacity-50"
                      >
                        <div className="w-full h-full bg-amber-500 rounded-full group-hover:scale-95 transition-transform flex items-center justify-center shadow-[0_0_20px_rgba(245,158,11,0.4)]">
                          <Sparkles className="w-8 h-8 text-zinc-950" />
                        </div>
                      </button>

                      <div className="w-14 h-14" /> {/* Spacer for balance */}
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
                      <button onClick={resetAnalyzer} className="p-2 bg-zinc-800 hover:bg-zinc-700 rounded-full text-zinc-400 transition-colors">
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

                        <div>
                          <h3 className="text-sm font-medium text-emerald-400 flex items-center gap-2 mb-3">
                            <CheckCircle2 className="w-4 h-4" /> Remedies
                          </h3>
                          <ul className="space-y-2">
                            {result.remedies?.map((remedy: string, i: number) => (
                              <li key={i} className="text-sm text-zinc-300 flex items-start gap-2 bg-emerald-500/5 p-3 rounded-xl border border-emerald-500/10">
                                <span className="text-emerald-500 text-xs mt-0.5 shrink-0">✦</span>
                                {remedy}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ) : error ? (
                  <div className="text-center">
                    <AlertCircle className="w-12 h-12 text-rose-500 mx-auto mb-4" />
                    <p className="text-rose-400 mb-6">{error}</p>
                    <button onClick={resetAnalyzer} className="px-6 py-2 bg-zinc-800 text-zinc-200 rounded-full font-medium flex items-center gap-2 mx-auto">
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
