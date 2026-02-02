
import React, { useState, useEffect, useRef } from 'react';
import { GoogleGenAI, Modality, LiveServerMessage } from '@google/genai';
import { encode, decode, decodeAudioData } from '../utils/audio';

const LiveSession: React.FC = () => {
  const [isActive, setIsActive] = useState(false);
  const [transcription, setTranscription] = useState<{role: string, text: string}[]>([]);
  const [isConnecting, setIsConnecting] = useState(false);
  
  const audioContextRef = useRef<{ input: AudioContext; output: AudioContext } | null>(null);
  const sessionRef = useRef<any>(null);
  const sourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());
  const nextStartTimeRef = useRef<number>(0);

  const startSession = async () => {
    if (isActive) return;
    setIsConnecting(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });
      
      const inputCtx = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 16000 });
      const outputCtx = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
      audioContextRef.current = { input: inputCtx, output: outputCtx };

      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });

      const sessionPromise = ai.live.connect({
        model: 'gemini-2.5-flash-native-audio-preview-12-2025',
        callbacks: {
          onopen: () => {
            console.debug('Live session opened');
            setIsActive(true);
            setIsConnecting(false);

            // Audio Input streaming
            const source = inputCtx.createMediaStreamSource(stream);
            const scriptProcessor = inputCtx.createScriptProcessor(4096, 1, 1);
            scriptProcessor.onaudioprocess = (e) => {
              const inputData = e.inputBuffer.getChannelData(0);
              const l = inputData.length;
              const int16 = new Int16Array(l);
              for (let i = 0; i < l; i++) int16[i] = inputData[i] * 32768;
              
              const pcmBlob = {
                data: encode(new Uint8Array(int16.buffer)),
                mimeType: 'audio/pcm;rate=16000'
              };

              sessionPromise.then(session => {
                session.sendRealtimeInput({ media: pcmBlob });
              });
            };
            source.connect(scriptProcessor);
            scriptProcessor.connect(inputCtx.destination);
          },
          onmessage: async (message: LiveServerMessage) => {
            // Audio Output Handling
            const base64Audio = message.serverContent?.modelTurn?.parts[0]?.inlineData?.data;
            if (base64Audio) {
              const outCtx = audioContextRef.current?.output;
              if (outCtx) {
                nextStartTimeRef.current = Math.max(nextStartTimeRef.current, outCtx.currentTime);
                const audioBuffer = await decodeAudioData(decode(base64Audio), outCtx, 24000, 1);
                const source = outCtx.createBufferSource();
                source.buffer = audioBuffer;
                source.connect(outCtx.destination);
                source.start(nextStartTimeRef.current);
                nextStartTimeRef.current += audioBuffer.duration;
                sourcesRef.current.add(source);
                source.onended = () => sourcesRef.current.delete(source);
              }
            }

            // Interruptions
            if (message.serverContent?.interrupted) {
              sourcesRef.current.forEach(s => s.stop());
              sourcesRef.current.clear();
              nextStartTimeRef.current = 0;
            }

            // Transcriptions
            if (message.serverContent?.outputTranscription) {
              const text = message.serverContent.outputTranscription.text;
              setTranscription(prev => [...prev, { role: 'Nexus', text }]);
            }
            if (message.serverContent?.inputTranscription) {
              const text = message.serverContent.inputTranscription.text;
              setTranscription(prev => [...prev, { role: 'You', text }]);
            }
          },
          onerror: (e) => {
            console.error('Session error', e);
            stopSession();
          },
          onclose: () => {
            console.debug('Session closed');
            stopSession();
          }
        },
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: {
            voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Zephyr' } }
          },
          outputAudioTranscription: {},
          inputAudioTranscription: {},
          systemInstruction: 'You are a professional AI consultant. Speak naturally and assist the user with complex reasoning tasks.'
        }
      });

      sessionRef.current = await sessionPromise;
    } catch (error) {
      console.error(error);
      alert('Failed to start live session. Ensure microphone access is granted.');
      setIsConnecting(false);
    }
  };

  const stopSession = () => {
    setIsActive(false);
    setIsConnecting(false);
    if (sessionRef.current) {
      sessionRef.current.close();
      sessionRef.current = null;
    }
    if (audioContextRef.current) {
      audioContextRef.current.input.close();
      audioContextRef.current.output.close();
      audioContextRef.current = null;
    }
    setTranscription([]);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <header className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold font-outfit text-white">Live Voice Lab</h2>
          <p className="text-gray-400 mt-2">Zero-latency human-like interaction with Gemini.</p>
        </div>
      </header>

      <div className="bg-gray-900 border border-gray-800 rounded-3xl p-12 text-center space-y-8 shadow-2xl overflow-hidden relative">
        {isActive && (
          <div className="absolute top-6 right-6 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping" />
            <span className="text-[10px] font-bold text-rose-500 uppercase tracking-widest">Live On Air</span>
          </div>
        )}

        <div className="flex justify-center items-center h-48">
          {isActive ? (
            <div className="flex items-center gap-1 h-32">
               {[...Array(20)].map((_, i) => (
                 <div 
                   key={i} 
                   className="w-1.5 bg-indigo-500 rounded-full animate-pulse" 
                   style={{ height: `${20 + Math.random() * 80}%`, animationDelay: `${i * 0.1}s` }} 
                 />
               ))}
            </div>
          ) : (
            <div className="w-32 h-32 bg-gray-800/50 rounded-full border border-gray-700 flex items-center justify-center">
              <svg className="w-12 h-12 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" /></svg>
            </div>
          )}
        </div>

        <div className="max-w-md mx-auto space-y-4">
          <h3 className="text-2xl font-bold text-white">
            {isActive ? 'Conversation Active' : isConnecting ? 'Establishing Connection...' : 'Voice Conversation'}
          </h3>
          <p className="text-gray-400">
            {isActive ? 'Nexus is listening and ready to assist. Speak naturally.' : 'Start a real-time voice session to experience the fastest AI response times available.'}
          </p>
        </div>

        <div className="flex justify-center">
          {isActive ? (
            <button 
              onClick={stopSession}
              className="px-10 py-4 bg-rose-600 hover:bg-rose-500 text-white font-bold rounded-2xl transition-all shadow-xl flex items-center gap-3"
            >
              <div className="w-3 h-3 bg-white rounded-sm" />
              Terminate Session
            </button>
          ) : (
            <button 
              onClick={startSession}
              disabled={isConnecting}
              className="px-10 py-4 bg-indigo-600 hover:bg-indigo-500 disabled:bg-gray-800 text-white font-bold rounded-2xl transition-all shadow-xl flex items-center gap-3"
            >
              {isConnecting ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" /><path d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              )}
              Initialize Link
            </button>
          )}
        </div>

        {transcription.length > 0 && (
          <div className="mt-12 text-left max-h-48 overflow-y-auto p-4 bg-gray-950/50 rounded-xl border border-gray-800 space-y-3">
             {transcription.slice(-5).map((t, idx) => (
               <div key={idx} className="flex gap-3 text-sm">
                 <span className={`font-bold uppercase text-[10px] w-12 pt-1 ${t.role === 'You' ? 'text-indigo-400' : 'text-emerald-400'}`}>{t.role}</span>
                 <p className="text-gray-300 flex-1">{t.text}</p>
               </div>
             ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default LiveSession;
