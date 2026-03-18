import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI, LiveServerMessage, Modality } from '@google/genai';
import { motion } from 'motion/react';
import { Mic, MicOff, PhoneCall, PhoneOff, Loader2, Volume2, ArrowLeft } from 'lucide-react';
import clsx from 'clsx';
import { Link } from 'react-router-dom';

export default function LiveConsultant() {
  const [isConnected, setIsConnected] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [transcript, setTranscript] = useState<{role: string, text: string}[]>([]);

  const sessionRef = useRef<any>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const processorRef = useRef<ScriptProcessorNode | null>(null);
  const sourceRef = useRef<MediaStreamAudioSourceNode | null>(null);
  const nextPlayTimeRef = useRef<number>(0);

  const connect = async () => {
    setIsConnecting(true);
    setError(null);
    setTranscript([]);
    
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      
      // Setup Audio Context for playback
      audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
      nextPlayTimeRef.current = audioContextRef.current.currentTime;

      const sessionPromise = ai.live.connect({
        model: "gemini-2.5-flash-native-audio-preview-09-2025",
        callbacks: {
          onopen: async () => {
            setIsConnected(true);
            setIsConnecting(false);
            
            // Start recording
            try {
              mediaStreamRef.current = await navigator.mediaDevices.getUserMedia({ audio: { sampleRate: 16000, channelCount: 1 } });
              const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 16000 });
              sourceRef.current = audioCtx.createMediaStreamSource(mediaStreamRef.current);
              processorRef.current = audioCtx.createScriptProcessor(4096, 1, 1);
              
              processorRef.current.onaudioprocess = (e) => {
                if (isMuted) return;
                const inputData = e.inputBuffer.getChannelData(0);
                const pcm16 = new Int16Array(inputData.length);
                for (let i = 0; i < inputData.length; i++) {
                  let s = Math.max(-1, Math.min(1, inputData[i]));
                  pcm16[i] = s < 0 ? s * 0x8000 : s * 0x7FFF;
                }
                
                const buffer = new ArrayBuffer(pcm16.length * 2);
                const view = new DataView(buffer);
                pcm16.forEach((val, i) => view.setInt16(i * 2, val, true));
                
                const base64Data = btoa(String.fromCharCode(...new Uint8Array(buffer)));
                
                sessionPromise.then((session) => {
                  session.sendRealtimeInput({
                    media: { data: base64Data, mimeType: 'audio/pcm;rate=16000' }
                  });
                });
              };
              
              sourceRef.current.connect(processorRef.current);
              processorRef.current.connect(audioCtx.destination);
            } catch (err) {
              console.error("Microphone error:", err);
              setError("Failed to access microphone.");
            }
          },
          onmessage: async (message: LiveServerMessage) => {
            // Handle Audio Output
            const base64Audio = message.serverContent?.modelTurn?.parts[0]?.inlineData?.data;
            if (base64Audio && audioContextRef.current) {
              const binaryString = atob(base64Audio);
              const bytes = new Uint8Array(binaryString.length);
              for (let i = 0; i < binaryString.length; i++) {
                bytes[i] = binaryString.charCodeAt(i);
              }
              
              const pcm16 = new Int16Array(bytes.buffer);
              const float32 = new Float32Array(pcm16.length);
              for (let i = 0; i < pcm16.length; i++) {
                float32[i] = pcm16[i] / 32768.0;
              }
              
              const audioBuffer = audioContextRef.current.createBuffer(1, float32.length, 24000);
              audioBuffer.getChannelData(0).set(float32);
              
              const source = audioContextRef.current.createBufferSource();
              source.buffer = audioBuffer;
              source.connect(audioContextRef.current.destination);
              
              const startTime = Math.max(audioContextRef.current.currentTime, nextPlayTimeRef.current);
              source.start(startTime);
              nextPlayTimeRef.current = startTime + audioBuffer.duration;
            }
            
            // Handle Interruption
            if (message.serverContent?.interrupted) {
              if (audioContextRef.current) {
                audioContextRef.current.close();
                audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
                nextPlayTimeRef.current = audioContextRef.current.currentTime;
              }
            }
            
            // Handle Transcription
            if (message.serverContent?.modelTurn?.parts) {
              const textParts = message.serverContent.modelTurn.parts.filter(p => p.text);
              if (textParts.length > 0) {
                const text = textParts.map(p => p.text).join(' ');
                setTranscript(prev => [...prev, { role: 'ai', text }]);
              }
            }
          },
          onerror: (err) => {
            console.error("Live API Error:", err);
            setError("Connection error occurred.");
            disconnect();
          },
          onclose: () => {
            disconnect();
          }
        },
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: {
            voiceConfig: { prebuiltVoiceConfig: { voiceName: "Zephyr" } },
          },
          systemInstruction: "You are an expert Vastu Shastra consultant. You provide helpful, concise, and accurate advice on Vastu principles for homes and offices. Keep your answers brief and conversational.",
        },
      });
      
      sessionRef.current = await sessionPromise;
      
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Failed to connect to Live Consultant.");
      setIsConnecting(false);
    }
  };

  const disconnect = () => {
    if (sessionRef.current) {
      sessionRef.current.close();
      sessionRef.current = null;
    }
    if (processorRef.current) {
      processorRef.current.disconnect();
      processorRef.current = null;
    }
    if (sourceRef.current) {
      sourceRef.current.disconnect();
      sourceRef.current = null;
    }
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach(t => t.stop());
      mediaStreamRef.current = null;
    }
    if (audioContextRef.current) {
      audioContextRef.current.close();
      audioContextRef.current = null;
    }
    setIsConnected(false);
    setIsConnecting(false);
  };

  useEffect(() => {
    return () => {
      disconnect();
    };
  }, []);

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <header className="mb-8 text-center">
        <Link to="/" className="inline-flex items-center text-sm text-zinc-400 hover:text-amber-500 transition-colors mb-4">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Dashboard
        </Link>
        <h1 className="text-4xl font-serif text-amber-50 mb-4 flex items-center justify-center gap-3">
          <PhoneCall className="w-8 h-8 text-amber-500" />
          Live Vastu Consultation
        </h1>
        <p className="text-zinc-400 max-w-2xl mx-auto">
          Speak directly with our advanced AI Vastu expert in real-time. Ask questions about your floor plan, directions, or general Vastu principles.
        </p>
      </header>

      <div className="flex flex-col items-center justify-center min-h-[400px] bg-zinc-900/40 border border-zinc-800 rounded-3xl p-8 relative overflow-hidden">
        {/* Animated Background Rings */}
        {isConnected && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <motion.div
              animate={{ scale: [1, 1.5, 1], opacity: [0.1, 0.3, 0.1] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="w-64 h-64 border border-amber-500/30 rounded-full"
            />
            <motion.div
              animate={{ scale: [1, 2, 1], opacity: [0.05, 0.2, 0.05] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              className="w-96 h-96 border border-amber-500/20 rounded-full absolute"
            />
          </div>
        )}

        <div className="z-10 flex flex-col items-center">
          <div className={clsx(
            "w-32 h-32 rounded-full flex items-center justify-center mb-8 transition-all duration-500 shadow-2xl",
            isConnected ? "bg-amber-500 shadow-amber-500/40" : "bg-zinc-800 shadow-none"
          )}>
            {isConnecting ? (
              <Loader2 className="w-12 h-12 text-zinc-400 animate-spin" />
            ) : isConnected ? (
              <Volume2 className="w-16 h-16 text-zinc-950" />
            ) : (
              <PhoneCall className="w-12 h-12 text-zinc-500" />
            )}
          </div>

          <h2 className="text-2xl font-medium text-zinc-100 mb-2">
            {isConnecting ? "Connecting..." : isConnected ? "Connected to AI Expert" : "Ready to Connect"}
          </h2>
          <p className="text-zinc-400 mb-8 text-center max-w-md">
            {isConnected 
              ? "Speak clearly into your microphone. The AI will respond with voice." 
              : "Click the button below to start a live voice session with our Vastu AI."}
          </p>

          {error && (
            <div className="mb-8 p-4 bg-rose-500/10 border border-rose-500/20 rounded-xl text-rose-400 text-sm text-center max-w-md">
              {error}
            </div>
          )}

          <div className="flex items-center gap-4">
            {!isConnected ? (
              <button
                onClick={connect}
                disabled={isConnecting}
                className="px-8 py-4 bg-amber-500 hover:bg-amber-600 disabled:bg-zinc-800 disabled:text-zinc-500 text-zinc-950 font-medium rounded-full transition-all flex items-center gap-3 text-lg"
              >
                <PhoneCall className="w-6 h-6" />
                Start Call
              </button>
            ) : (
              <>
                <button
                  onClick={() => setIsMuted(!isMuted)}
                  className={clsx(
                    "p-4 rounded-full transition-colors flex items-center justify-center",
                    isMuted ? "bg-rose-500/20 text-rose-400 hover:bg-rose-500/30" : "bg-zinc-800 text-zinc-300 hover:bg-zinc-700"
                  )}
                >
                  {isMuted ? <MicOff className="w-6 h-6" /> : <Mic className="w-6 h-6" />}
                </button>
                <button
                  onClick={disconnect}
                  className="px-8 py-4 bg-rose-500 hover:bg-rose-600 text-white font-medium rounded-full transition-all flex items-center gap-3 text-lg shadow-lg shadow-rose-500/20"
                >
                  <PhoneOff className="w-6 h-6" />
                  End Call
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Transcript Area (Optional, for debugging or accessibility) */}
      {transcript.length > 0 && (
        <div className="bg-zinc-900/30 border border-zinc-800 rounded-2xl p-6 max-h-60 overflow-y-auto custom-scrollbar">
          <h3 className="text-sm font-medium text-zinc-500 mb-4 uppercase tracking-wider">Live Transcript</h3>
          <div className="space-y-4">
            {transcript.map((msg, idx) => (
              <div key={idx} className={clsx("flex", msg.role === 'ai' ? "justify-start" : "justify-end")}>
                <div className={clsx(
                  "max-w-[80%] rounded-2xl px-4 py-2 text-sm",
                  msg.role === 'ai' ? "bg-zinc-800 text-zinc-200" : "bg-amber-500/20 text-amber-100"
                )}>
                  {msg.text}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
