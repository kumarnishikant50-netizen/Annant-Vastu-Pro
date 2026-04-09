import React, { useState, useEffect, useRef } from 'react';
import { GoogleGenAI, GenerateContentResponse, Modality } from '@google/genai';
import { Send, Bot, User, Loader2, Sparkles, Volume2, Mic, MicOff, ArrowLeft } from 'lucide-react';
import { motion } from 'motion/react';
import { v4 as uuidv4 } from 'uuid';
import clsx from 'clsx';
import Markdown from 'react-markdown';
import { Link } from 'react-router-dom';

interface Message {
  id: string;
  role: 'user' | 'model';
  text: string;
  isStreaming?: boolean;
}

export default function Assistant() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      role: 'model',
      text: 'Namaste! I am Annant, your personal Vastu Shastra expert. How can I help you harmonize your space today?',
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isPlayingTTS, setIsPlayingTTS] = useState(false);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const chatRef = useRef<any>(null);
  const recognitionRef = useRef<any>(null);
  const audioContextRef = useRef<AudioContext | null>(null);

  // Initialize the chat session
  useEffect(() => {
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    chatRef.current = ai.chats.create({
      model: 'gemini-3.1-flash-lite-preview', // Low-latency model
      config: {
        systemInstruction: `You are Annant, a premium, expert Modern Advanced Vastu and Astro-Vastu consultant. 
        You provide accurate, practical advice based on Modern Advanced Vastu principles (including MahaVastu, 16 zones, 32 entrances, 5 elements balancing, and space alchemy) AND Astro-Vastu (correlating astrology, horoscopes, and planetary positions with Vastu zones) to help users harmonize their homes and workspaces. 
        Be polite, insightful, and concise. Use formatting like bullet points or bold text to make your advice easy to read.
        If a user asks about directions, zones, remedies, or astrological impacts on their space, provide specific and actionable guidance based on these modern advanced and astrological principles (e.g., using color therapy, metal strips, elemental balancing, planetary remedies, without suggesting structural demolition).`,
      },
    });

    // Initialize Speech Recognition
    if ('webkitSpeechRecognition' in window) {
      const SpeechRecognition = (window as any).webkitSpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = true;

      recognitionRef.current.onresult = (event: any) => {
        let interimTranscript = '';
        let finalTranscript = '';

        for (let i = event.resultIndex; i < event.results.length; ++i) {
          if (event.results[i].isFinal) {
            finalTranscript += event.results[i][0].transcript;
          } else {
            interimTranscript += event.results[i][0].transcript;
          }
        }

        if (finalTranscript) {
          setInput(prev => prev + ' ' + finalTranscript);
        }
      };

      recognitionRef.current.onerror = (event: any) => {
        console.error("Speech recognition error", event.error);
        setIsListening(false);
      };

      recognitionRef.current.onend = () => {
        setIsListening(false);
      };
    }
  }, []);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const toggleListening = () => {
    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
    } else {
      setInput('');
      recognitionRef.current?.start();
      setIsListening(true);
    }
  };

  const playTTS = async (text: string) => {
    if (isPlayingTTS) return;
    setIsPlayingTTS(true);
    
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash-preview-tts",
        contents: [{ parts: [{ text: text }] }],
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName: 'Kore' },
            },
          },
        },
      });

      const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
      if (base64Audio) {
        if (!audioContextRef.current) {
          audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
        }
        
        const binaryString = atob(base64Audio);
        const bytes = new Uint8Array(binaryString.length);
        for (let i = 0; i < binaryString.length; i++) {
          bytes[i] = binaryString.charCodeAt(i);
        }
        
        const audioBuffer = await audioContextRef.current.decodeAudioData(bytes.buffer);
        const source = audioContextRef.current.createBufferSource();
        source.buffer = audioBuffer;
        source.connect(audioContextRef.current.destination);
        source.onended = () => setIsPlayingTTS(false);
        source.start(0);
      } else {
        setIsPlayingTTS(false);
      }
    } catch (error) {
      console.error("TTS Error:", error);
      setIsPlayingTTS(false);
    }
  };

  const handleSendMessage = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!input.trim() || isLoading) return;

    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
    }

    const userText = input.trim();
    setInput('');
    
    // Add user message to UI
    const userMsgId = uuidv4();
    setMessages(prev => [...prev, { id: userMsgId, role: 'user', text: userText }]);
    
    setIsLoading(true);

    // Add a placeholder for the model's response
    const modelMsgId = uuidv4();
    setMessages(prev => [...prev, { id: modelMsgId, role: 'model', text: '', isStreaming: true }]);

    try {
      if (!chatRef.current) throw new Error("Chat not initialized");

      const responseStream = await chatRef.current.sendMessageStream({
        message: userText,
      });

      let fullText = '';
      for await (const chunk of responseStream) {
        const c = chunk as GenerateContentResponse;
        if (c.text) {
          fullText += c.text;
          setMessages(prev => 
            prev.map(msg => 
              msg.id === modelMsgId 
                ? { ...msg, text: fullText } 
                : msg
            )
          );
        }
      }

      // Mark streaming as complete
      setMessages(prev => 
        prev.map(msg => 
          msg.id === modelMsgId 
            ? { ...msg, isStreaming: false } 
            : msg
        )
      );
    } catch (error) {
      console.error("Chat error:", error);
      setMessages(prev => 
        prev.map(msg => 
          msg.id === modelMsgId 
            ? { ...msg, text: "I apologize, but I encountered an error connecting to the cosmic energies. Please try asking again.", isStreaming: false } 
            : msg
        )
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="max-w-4xl mx-auto h-[calc(100vh-8rem)] flex flex-col">
      <div className="text-center mb-6 shrink-0">
        <Link to="/" className="inline-flex items-center text-sm text-zinc-400 hover:text-amber-500 transition-colors mb-4">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Dashboard
        </Link>
        <h1 className="text-3xl font-serif text-amber-50 mb-2">Vastu Assistant</h1>
        <p className="text-zinc-400">Chat with our AI expert for personalized Vastu guidance.</p>
      </div>

      <div className="flex-1 bg-zinc-900/50 border border-zinc-800 rounded-3xl overflow-hidden shadow-2xl flex flex-col backdrop-blur-xl">
        {/* Chat Messages Area */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar">
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={clsx(
                "flex gap-4 max-w-[85%]",
                msg.role === 'user' ? "ml-auto flex-row-reverse" : "mr-auto"
              )}
            >
              <div className={clsx(
                "w-10 h-10 rounded-full flex items-center justify-center shrink-0 shadow-lg",
                msg.role === 'user' 
                  ? "bg-amber-500 text-zinc-950" 
                  : "bg-zinc-800 border border-zinc-700 text-amber-400"
              )}>
                {msg.role === 'user' ? <User className="w-5 h-5" /> : <Bot className="w-5 h-5" />}
              </div>
              
              <div className={clsx(
                "p-4 rounded-2xl shadow-sm relative group",
                msg.role === 'user'
                  ? "bg-amber-500 text-zinc-950 rounded-tr-sm"
                  : "bg-zinc-800/80 border border-zinc-700 text-zinc-200 rounded-tl-sm"
              )}>
                {/* Render text with basic markdown-like formatting handling (newlines) */}
                <div className="text-sm leading-relaxed prose prose-sm prose-invert max-w-none">
                  {msg.role === 'model' ? (
                    <div className="markdown-body">
                      <Markdown>{msg.text}</Markdown>
                    </div>
                  ) : (
                    <div className="whitespace-pre-wrap">{msg.text}</div>
                  )}
                  {msg.isStreaming && (
                    <span className="inline-block w-1.5 h-4 ml-1 bg-amber-400 animate-pulse align-middle" />
                  )}
                </div>
                
                {msg.role === 'model' && !msg.isStreaming && (
                  <button
                    onClick={() => playTTS(msg.text)}
                    disabled={isPlayingTTS}
                    className="absolute -right-10 top-2 p-2 text-zinc-500 hover:text-amber-400 opacity-0 group-hover:opacity-100 transition-opacity disabled:opacity-50"
                    title="Read aloud"
                  >
                    <Volume2 className={clsx("w-4 h-4", isPlayingTTS && "text-amber-500 animate-pulse")} />
                  </button>
                )}
              </div>
            </motion.div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-4 bg-zinc-950/50 border-t border-zinc-800">
          <form 
            onSubmit={handleSendMessage}
            className="relative flex items-end gap-2 bg-zinc-900 border border-zinc-700 rounded-2xl p-2 focus-within:border-amber-500/50 focus-within:ring-1 focus-within:ring-amber-500/50 transition-all"
          >
            <div className="p-2 text-amber-500 shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={isListening ? "Listening..." : "Ask about directions, remedies, or room placements..."}
              className="w-full max-h-32 min-h-[44px] bg-transparent border-none focus:ring-0 text-zinc-200 placeholder-zinc-500 resize-none py-3 custom-scrollbar text-sm"
              rows={1}
            />
            
            {recognitionRef.current && (
              <button
                type="button"
                onClick={toggleListening}
                className={clsx(
                  "p-3 rounded-xl transition-colors shrink-0 mb-0.5",
                  isListening ? "bg-rose-500/20 text-rose-400 hover:bg-rose-500/30" : "text-zinc-400 hover:text-amber-400 hover:bg-zinc-800"
                )}
                title={isListening ? "Stop listening" : "Start listening"}
              >
                {isListening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
              </button>
            )}

            <button
              type="submit"
              disabled={!input.trim() || isLoading}
              className="p-3 bg-amber-500 hover:bg-amber-600 disabled:bg-zinc-800 disabled:text-zinc-600 text-zinc-950 rounded-xl transition-colors shrink-0 mb-0.5"
            >
              {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
            </button>
          </form>
          <div className="text-center mt-2">
            <p className="text-[10px] text-zinc-600 uppercase tracking-wider">AI can make mistakes. Verify important Vastu decisions.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
