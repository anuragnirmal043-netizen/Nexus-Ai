
import React from 'react';
import { View } from '../types';

interface DashboardProps {
  onViewChange: (view: View) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ onViewChange }) => {
  const features = [
    { title: 'Generative Video', description: 'Create stunning 720p/1080p videos with Veo 3.1.', color: 'indigo', view: View.VIDEO },
    { title: 'Live Voice Lab', description: 'Experience zero-latency real-time conversations.', color: 'rose', view: View.LIVE },
    { title: 'Grounding Writer', description: 'Write with verified sources via Google Search & Maps.', color: 'emerald', view: View.WRITER },
    { title: 'HD Visionary', description: 'Prompt-to-image with editing capabilities.', color: 'amber', view: View.IMAGE },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <header>
        <h2 className="text-3xl font-bold font-outfit text-white">Welcome back, Architect</h2>
        <p className="text-gray-400 mt-2">Explore the next generation of creative AI interfaces.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
        {features.map((f, i) => (
          <button
            key={i}
            onClick={() => onViewChange(f.view)}
            className="group relative p-8 bg-gray-900 border border-gray-800 rounded-3xl text-left transition-all hover:border-gray-700 hover:bg-gray-800/80"
          >
            <div className={`w-12 h-12 rounded-2xl bg-${f.color}-600/10 flex items-center justify-center mb-6 ring-1 ring-${f.color}-500/20`}>
              <div className={`w-3 h-3 rounded-full bg-${f.color}-500 shadow-[0_0_10px_rgba(var(--tw-color-${f.color}-500),0.5)]`} />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">{f.title}</h3>
            <p className="text-gray-400 leading-relaxed">{f.description}</p>
            <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-white/80 group-hover:text-white transition-colors">
              Explore Tool
              <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </div>
          </button>
        ))}
      </div>

      <div className="bg-gradient-to-br from-indigo-900/20 to-purple-900/20 border border-indigo-500/20 rounded-3xl p-8 flex flex-col md:flex-row items-center gap-8">
        <div className="flex-1">
          <span className="px-3 py-1 bg-indigo-500/20 text-indigo-400 text-xs font-bold rounded-full border border-indigo-500/30">LATEST UPDATE</span>
          <h3 className="text-2xl font-bold text-white mt-4">Veo 3.1 Fast Preview</h3>
          <p className="text-gray-300 mt-2">Generate cinematic videos in seconds. Experience high-fidelity motion graphics and natural scene dynamics.</p>
          <button 
            onClick={() => onViewChange(View.VIDEO)}
            className="mt-6 px-6 py-3 bg-white text-gray-900 font-bold rounded-xl hover:bg-gray-100 transition-colors"
          >
            Try Cinematic Now
          </button>
        </div>
        <div className="w-full md:w-1/3 aspect-video bg-gray-950 rounded-2xl overflow-hidden border border-white/10 relative group">
          <img src="https://picsum.photos/seed/veo/400/225" className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700" alt="Veo preview" />
          <div className="absolute inset-0 flex items-center justify-center">
             <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border border-white/30">
                <div className="w-0 h-0 border-t-[8px] border-t-transparent border-l-[12px] border-l-white border-b-[8px] border-b-transparent ml-1" />
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
