import React, { useState } from 'react';
import { Search, Globe, Mail, Folder, Calendar, MapPin, Play, FileText, Sparkles, ArrowRight } from 'lucide-react';
import { MatrixRain } from './MatrixRain';

interface GooglePageProps {
  onNavigate: (url: string) => void;
  userEmail: string;
}

export function GooglePage({ onNavigate, userEmail }: GooglePageProps) {
  const [query, setQuery] = useState('');

  const handleGoogleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    onNavigate(`skaner://search?q=${encodeURIComponent(query)}`);
  };

  const googleApps = [
    { name: 'Gmail', icon: Mail, url: 'https://mail.google.com', color: 'text-rose-400 bg-rose-500/10 border-rose-500/30' },
    { name: 'Google Drive', icon: Folder, url: 'https://drive.google.com', color: 'text-amber-400 bg-amber-500/10 border-amber-500/30' },
    { name: 'YouTube', icon: Play, url: 'https://www.youtube.com', color: 'text-red-400 bg-red-500/10 border-red-500/30' },
    { name: 'Calendar', icon: Calendar, url: 'https://calendar.google.com', color: 'text-blue-400 bg-blue-500/10 border-blue-500/30' },
    { name: 'Google Maps', icon: MapPin, url: 'https://maps.google.com', color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30' },
    { name: 'Google Docs', icon: FileText, url: 'https://docs.google.com', color: 'text-sky-400 bg-sky-500/10 border-sky-500/30' },
  ];

  return (
    <div className="flex-1 bg-[#050b14] text-white overflow-y-auto p-6 md:p-12 select-none relative flex flex-col items-center justify-center">
      <MatrixRain />

      <div className="w-full max-w-4xl mx-auto flex flex-col items-center text-center space-y-8 relative z-10 my-auto">
        
        {/* Google Branding & Account Status */}
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/15 border border-blue-500/30 text-blue-300 text-xs font-semibold tracking-wide shadow-lg shadow-blue-500/10 backdrop-blur">
            <Globe className="w-3.5 h-3.5 text-blue-400 animate-pulse" />
            <span>Google Integration Active • Connected Account: <strong className="text-white">{userEmail}</strong></span>
          </div>

          <div className="flex items-center justify-center gap-2">
            <span className="text-4xl md:text-6xl font-extrabold tracking-tight text-blue-500">G</span>
            <span className="text-4xl md:text-6xl font-extrabold tracking-tight text-red-500">o</span>
            <span className="text-4xl md:text-6xl font-extrabold tracking-tight text-amber-400">o</span>
            <span className="text-4xl md:text-6xl font-extrabold tracking-tight text-blue-500">g</span>
            <span className="text-4xl md:text-6xl font-extrabold tracking-tight text-emerald-400">l</span>
            <span className="text-4xl md:text-6xl font-extrabold tracking-tight text-red-500">e</span>
            <span className="text-2xl md:text-3xl font-bold text-cyan-400 ml-2 font-mono">SkanerAI</span>
          </div>
          <p className="text-sm text-neutral-300 max-w-md mx-auto">
            Experience lightning-fast web searching powered by Google and synthesized by SkanerAI neural core.
          </p>
        </div>

        {/* Search Bar */}
        <form onSubmit={handleGoogleSearch} className="w-full max-w-2xl relative">
          <div className="flex items-center bg-[#0a1222]/90 border border-blue-500/40 focus-within:border-blue-400 rounded-2xl px-5 py-4 shadow-2xl transition backdrop-blur">
            <Search className="w-5 h-5 text-blue-400 mr-3 shrink-0" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search Google or type a URL..."
              className="flex-1 bg-transparent text-sm text-white placeholder-neutral-400 focus:outline-none"
              autoFocus
            />
            <button
              type="submit"
              className="bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white px-4 py-2 rounded-xl text-xs font-semibold shadow-lg shadow-blue-500/30 transition flex items-center gap-1.5 shrink-0"
            >
              <span>Search</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </form>

        {/* Google Apps Launcher Grid */}
        <div className="w-full max-w-2xl bg-[#0a1222]/80 border border-cyan-900/50 rounded-3xl p-6 shadow-xl backdrop-blur space-y-4">
          <h3 className="text-xs font-bold text-neutral-400 uppercase tracking-widest text-left font-mono">Google Workspace & Ecosystem</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {googleApps.map((app, idx) => {
              const Icon = app.icon;
              return (
                <div
                  key={idx}
                  onClick={() => onNavigate(app.url)}
                  className="group flex items-center gap-3 p-3 bg-[#050b14] hover:bg-cyan-950/40 border border-cyan-900/60 rounded-2xl cursor-pointer transition text-left shadow"
                >
                  <div className={`w-9 h-9 rounded-xl border flex items-center justify-center ${app.color}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="overflow-hidden">
                    <h4 className="font-semibold text-xs text-white group-hover:text-blue-300 truncate">{app.name}</h4>
                    <span className="text-[10px] text-neutral-500 font-mono">Connected</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Account History Sync Footer */}
        <div className="text-xs text-neutral-400 font-mono pt-4">
          History & preferences are securely synchronized to your account (<span className="text-cyan-400">{userEmail}</span>).
        </div>

      </div>
    </div>
  );
}
