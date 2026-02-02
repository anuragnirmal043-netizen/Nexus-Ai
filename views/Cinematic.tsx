
import React, { useState, useEffect } from 'react';
import { GoogleGenAI } from '@google/genai';

const Cinematic: React.FC = () => {
  const [hasKey, setHasKey] = useState<boolean | null>(null);
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [status, setStatus] = useState('');

  useEffect(() => {
    checkKey();
  }, []);

  const checkKey = async () => {
    // Check if the user has selected an API key. 
    // This is mandatory for Veo models.
    const selected = await (window as any).aistudio.hasSelectedApiKey();
    setHasKey(selected);
  };

  const handleOpenKeySelector = async () => {
    await (window as any).aistudio.openSelectKey();
    // Assuming selection was successful as per instructions
    setHasKey(true);
  };

  const generateVideo = async () => {
    if (!prompt.trim() || isGenerating) return;
    setIsGenerating(true);
    setVideoUrl(null);
    setStatus('Initializing Veo Engine...');

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });
      let operation = await ai.models.generateVideos({
        model: 'veo-3.1-fast-generate-preview',
        prompt,
        config: {
          numberOfVideos: 1,
          resolution: '720p',
          aspectRatio: '16:9'
        }
      });

      setStatus('Processing visual dynamics...');
      
      while (!operation.done) {
        await new Promise(resolve => setTimeout(resolve, 10000));
        operation = await ai.operations.getVideosOperation({ operation: operation });
        const progressMessages = [
          'Synthesizing temporal consistency...',
          'Rendering motion vectors...',
          'Applying cinematic filters...',
          'Finalizing high-res output...'
        ];
        setStatus(progressMessages[Math.floor(Math.random() * progressMessages.length)]);
      }

      const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
      if (downloadLink) {
        const fetchResponse = await fetch(`${downloadLink}&key=${process.env.API_KEY}`);
        const videoBlob = await fetchResponse.blob();
        setVideoUrl(URL.createObjectURL(videoBlob));
      }
    } catch (error: any) {
      console.error(error);
      if (error.message?.includes('Requested entity was not found')) {
        setHasKey(false);
      }
      alert('Video generation failed. Check your API key or usage limits.');
    } finally {
      setIsGenerating(false);
      setStatus('');
    }
  };

  if (hasKey === false) {
    return (
      <div className="h-[calc(100vh-8rem)] flex items-center justify-center">
        <div className="max-w-md w-full p-8 bg-gray-900 border border-gray-800 rounded-3xl text-center space-y-6">
          <div className="w-16 h-16 bg-amber-500/10 rounded-2xl flex items-center justify-center mx-auto ring-1 ring-amber-500/20">
             <svg className="w-8 h-8 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
          </div>
          <div>
            <h3 className="text-xl font-bold text-white">API Key Required</h3>
            <p className="text-gray-400 mt-2">To use Veo 3.1 video generation, you must select an API key from a paid GCP project.</p>
          </div>
          <div className="pt-4 space-y-3">
            <button
              onClick={handleOpenKeySelector}
              className="w-full py-3 bg-white text-gray-900 font-bold rounded-xl hover:bg-gray-100 transition-all shadow-xl"
            >
              Select Paid API Key
            </button>
            <a 
              href="https://ai.google.dev/gemini-api/docs/billing" 
              target="_blank" 
              className="block text-xs text-indigo-400 hover:underline"
            >
              Learn about Gemini API billing
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <header className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold font-outfit text-white">Cinematic Studio</h2>
          <p className="text-gray-400 mt-2">Generate high-fidelity videos with Veo 3.1 Fast Preview.</p>
        </div>
        {hasKey && (
          <div className="px-3 py-1 bg-gray-800 border border-gray-700 rounded-full flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-emerald-500" />
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter">API Key Authenticated</span>
          </div>
        )}
      </header>

      <div className="bg-gray-900 border border-gray-800 rounded-3xl p-8 shadow-2xl space-y-8">
        <div className="relative">
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            disabled={isGenerating}
            placeholder="A cinematic shot of a neon cyberpunk city at night with flying cars and rain reflections on the ground, high quality, 4k, hyper-realistic..."
            className="w-full bg-gray-950 border border-gray-800 rounded-2xl p-6 text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 min-h-[120px] resize-none text-lg leading-relaxed shadow-inner"
          />
          <button
            onClick={generateVideo}
            disabled={!prompt.trim() || isGenerating}
            className="absolute bottom-6 right-6 px-8 py-3 bg-indigo-600 hover:bg-indigo-500 disabled:bg-gray-800 text-white font-bold rounded-xl transition-all shadow-xl flex items-center gap-2"
          >
            {isGenerating ? 'Generating Video...' : 'Synthesize Motion'}
          </button>
        </div>

        <div className="aspect-video w-full bg-gray-950 rounded-2xl overflow-hidden border border-gray-800 flex items-center justify-center relative">
          {isGenerating ? (
            <div className="text-center space-y-6">
              <div className="w-20 h-20 relative mx-auto">
                 <div className="absolute inset-0 border-4 border-indigo-500/20 rounded-full" />
                 <div className="absolute inset-0 border-4 border-transparent border-t-indigo-500 rounded-full animate-spin" />
              </div>
              <div>
                <p className="text-white font-bold text-xl">{status}</p>
                <p className="text-gray-500 text-sm mt-2">This may take 1-2 minutes. Stay tuned.</p>
              </div>
            </div>
          ) : videoUrl ? (
            <video 
              src={videoUrl} 
              controls 
              autoPlay 
              loop 
              className="w-full h-full object-cover animate-in fade-in zoom-in-95 duration-1000" 
            />
          ) : (
            <div className="text-center p-12 opacity-40">
               <svg className="w-16 h-16 text-gray-600 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M7 4v16M17 4v16M3 8h4m10 0h4M3 12h18M3 16h4m10 0h4M4 20h16a2 2 0 002-2V6a2 2 0 00-2-2H4a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
               <p className="text-lg font-medium text-gray-500">Video Canvas Empty</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Cinematic;
