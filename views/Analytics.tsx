
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';

const data = [
  { name: 'Mon', usage: 4000, tokens: 2400 },
  { name: 'Tue', usage: 3000, tokens: 1398 },
  { name: 'Wed', usage: 2000, tokens: 9800 },
  { name: 'Thu', usage: 2780, tokens: 3908 },
  { name: 'Fri', usage: 1890, tokens: 4800 },
  { name: 'Sat', usage: 2390, tokens: 3800 },
  { name: 'Sun', usage: 3490, tokens: 4300 },
];

const Analytics: React.FC = () => {
  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <header>
        <h2 className="text-3xl font-bold font-outfit text-white">System Insights</h2>
        <p className="text-gray-400 mt-2">Monitor your creative output and model performance metrics.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: 'Total Tokens', value: '1.2M', delta: '+12.5%', icon: 'M13 10V3L4 14h7v7l9-11h-7z' },
          { label: 'Video Rendered', value: '42', delta: '+4.2%', icon: 'M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z' },
          { label: 'Live Minutes', value: '1,420', delta: '+18.1%', icon: 'M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z' },
        ].map((stat, i) => (
          <div key={i} className="bg-gray-900 border border-gray-800 p-6 rounded-3xl">
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 bg-gray-800 rounded-xl flex items-center justify-center text-indigo-400">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={stat.icon} /></svg>
              </div>
              <span className="text-xs font-bold text-emerald-400">{stat.delta}</span>
            </div>
            <p className="text-gray-400 text-sm font-medium">{stat.label}</p>
            <h4 className="text-3xl font-bold text-white mt-1">{stat.value}</h4>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-gray-900 border border-gray-800 p-8 rounded-3xl h-96 shadow-xl">
          <h3 className="text-lg font-bold text-white mb-6">Weekly Token Distribution</h3>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" vertical={false} />
              <XAxis dataKey="name" stroke="#9CA3AF" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="#9CA3AF" fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#111827', border: '1px solid #374151', borderRadius: '12px' }}
                itemStyle={{ color: '#818CF8' }}
              />
              <Bar dataKey="tokens" fill="#6366F1" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-gray-900 border border-gray-800 p-8 rounded-3xl h-96 shadow-xl">
          <h3 className="text-lg font-bold text-white mb-6">Activity Frequency</h3>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data}>
              <defs>
                <linearGradient id="colorUsage" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#818CF8" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#818CF8" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" vertical={false} />
              <XAxis dataKey="name" stroke="#9CA3AF" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="#9CA3AF" fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#111827', border: '1px solid #374151', borderRadius: '12px' }}
                itemStyle={{ color: '#818CF8' }}
              />
              <Area type="monotone" dataKey="usage" stroke="#818CF8" fillOpacity={1} fill="url(#colorUsage)" strokeWidth={3} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
