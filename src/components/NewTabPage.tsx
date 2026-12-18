import React, { useState } from 'react';
import { Search, Sparkles, Globe, Shield, Cpu, ArrowRight, EyeOff, Flame, ArrowUpRight, Network, Lock } from 'lucide-react';
import { MatrixRain } from './MatrixRain';

interface NewTabPageProps {
  onNavigate: (url: string) => void;
  isIncognito?: boolean;
}

export function NewTabPage({ onNavigate, isIncognito }: NewTabPageProps) {
  const [query, setQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    if (query.toLowerCase().startsWith('google ')) {
      onNavigate(`skaner://search?q=${encodeURIComponent(query.slice(7).trim())}`);
    } else {
      onNavigate(`skaner://search?q=${encodeURIComponent(query)}`);
    }
  };

  const shortcuts = [
    { title: 'SkanerAI Incógnito', subtitle: 'Portada Principal & SXc', icon: Flame, url: 'skaner://incognito', color: 'from-amber-500 to-orange-600', isFlagship: true },
    { title: 'Google Integration Hub', subtitle: 'Search & Google Apps', icon: Globe, url: 'skaner://google', color: 'from-blue-600 to-cyan-500' },
    { title: 'Sistemobile', subtitle: 'https://sistemobile.ai.studio/', icon: Globe, url: 'https://sistemobile.ai.studio/', color: 'from-cyan-600 to-blue-600', isExternal: true },
    { title: 'MSN Correo Digital', subtitle: 'https://msn-digital.ai.studio/', icon: Globe, url: 'https://msn-digital.ai.studio/', color: 'from-blue-600 to-indigo-600', isExternal: true },
    { title: 'Muse de Meta', subtitle: 'Asistente de Gadrael', icon: Sparkles, url: 'https://sistemobile.ai.studio/', color: 'from-purple-600 to-indigo-600', isExternal: true },
    { title: 'SkanerSearch AI', subtitle: 'Buscador Privado', icon: Search, url: 'skaner://search?q=Quantum Computing 2026', color: 'from-cyan-600 to-blue-700' },
    { title: 'Privacy Shield', subtitle: 'Control Huella Digital', icon: Shield, url: 'skaner://privacy', color: 'from-sky-600 to-blue-600' },
    { title: 'studio websXx', subtitle: 'Creator Studio & SXc', icon: Flame, url: 'skaner://incognito', color: 'from-purple-600 to-pink-600' },
  ];

  return (
    <div className={`flex-1 ${isIncognito ? 'bg-[#0f071a]' : 'bg-[#050b14]'} text-white flex flex-col items-center justify-center p-6 select-none overflow-y-auto relative`}>
      {/* Matrix Nova Rain Effect */}
      <MatrixRain />

      <div className="w-full max-w-3xl mx-auto flex flex-col items-center text-center space-y-8 my-auto relative z-10">
        
        {/* Branding & Incognito Banner */}
        <div className="space-y-3">
          {isIncognito ? (
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-500/15 border border-purple-500/30 text-purple-300 text-xs font-semibold tracking-wide shadow-lg shadow-purple-500/10 backdrop-blur">
              <EyeOff className="w-3.5 h-3.5 text-purple-400 animate-pulse" />
              <span>Incognito Mode Active • History & Session Cleared on Close</span>
            </div>
          ) : (
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-semibold tracking-wide shadow-lg shadow-cyan-500/10 backdrop-blur">
              <Sparkles className="w-3.5 h-3.5 animate-pulse text-cyan-400" />
              <span>SkanerAI Browser • Google & Matrix Nova Edition</span>
            </div>
          )}

          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight bg-gradient-to-r from-white via-cyan-200 to-blue-400 bg-clip-text text-transparent">
            {isIncognito ? 'Private Incognito Browsing' : 'SkanerAI Internet'}
          </h1>
          <p className="text-sm md:text-base text-neutral-300 max-w-xl mx-auto">
            {isIncognito
              ? 'Now you can browse privately. Other people who use this device won’t see your activity. However, downloads and bookmarks will be saved.'
              : 'Autonomous web browser powered by Google search integration, neural synthesis, and Nova-style Matrix security streams.'}
          </p>

          <div className="pt-2">
            <button
              onClick={() => onNavigate('skaner://incognito')}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-gradient-to-r from-amber-600/30 via-orange-600/30 to-rose-600/30 hover:from-amber-600/50 hover:to-orange-600/50 border border-orange-500/50 text-orange-300 text-xs font-semibold shadow-lg shadow-orange-950/40 transition"
            >
              <Flame className="w-4 h-4 text-orange-400 animate-pulse" />
              <span>Abrir Portada Principal: SkanerAI Incógnito • SXc</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Central Omnibox */}
        <form onSubmit={handleSearch} className="w-full max-w-2xl relative">
          <div className={`flex items-center ${isIncognito ? 'bg-[#140a24]/90 border-purple-500/40 focus-within:border-purple-400' : 'bg-[#0a1222]/90 border-cyan-500/30 focus-within:border-cyan-400'} border-2 rounded-2xl px-5 py-3.5 shadow-2xl transition backdrop-blur gap-2`}>
            <Search className={`w-5 h-5 ${isIncognito ? 'text-purple-400' : 'text-cyan-400'} shrink-0`} />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search with Google / SkanerSearch or enter URL..."
              className="flex-1 bg-transparent text-sm text-white placeholder-neutral-400 focus:outline-none"
              autoFocus
            />
            
            <button
              type="button"
              onClick={() => {
                const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
                if (!SpeechRecognition) {
                  alert('Speech recognition not supported in this browser.');
                  return;
                }
                const recognition = new SpeechRecognition();
                recognition.lang = 'es-ES';
                recognition.onresult = (event: any) => {
                  setQuery(event.results[0][0].transcript);
                };
                recognition.start();
              }}
              className="p-2 rounded-xl text-neutral-400 hover:text-cyan-400 hover:bg-cyan-500/10 transition"
              title="Dictado por voz (Voice Input)"
            >
              🎤
            </button>

            <button
              type="submit"
              className={`bg-gradient-to-r ${isIncognito ? 'from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 shadow-purple-500/30' : 'from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 shadow-cyan-500/30'} text-white px-4 py-2 rounded-xl text-xs font-semibold shadow-lg transition flex items-center gap-1.5 shrink-0`}
            >
              <span>Ask AI</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </form>

        {/* Quick Access Shortcuts Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full pt-4">
          {shortcuts.map((s, idx) => {
            const Icon = s.icon;
            return (
              <div
                key={idx}
                onClick={() => {
                  if (s.isExternal) {
                    window.open(s.url, '_blank', 'noopener,noreferrer');
                  } else {
                    onNavigate(s.url);
                  }
                }}
                className="group bg-[#0a1222]/70 hover:bg-[#0a1222] border border-cyan-900/40 hover:border-cyan-500/50 p-4 rounded-2xl cursor-pointer transition text-left flex flex-col justify-between shadow-lg hover:shadow-cyan-500/10 backdrop-blur"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-tr ${s.color} flex items-center justify-center text-white shadow-md shadow-cyan-500/20`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  {s.isExternal ? (
                    <span className="text-[10px] text-cyan-300 group-hover:text-cyan-200 transition font-mono flex items-center gap-0.5">
                      <span>Real</span> <ArrowUpRight className="w-3 h-3" />
                    </span>
                  ) : (
                    <span className="text-[10px] text-cyan-400/70 group-hover:text-cyan-300 transition font-mono">
                      {s.isFlagship ? 'Portada SXc' : 'Matrix Node'}
                    </span>
                  )}
                </div>
                <div>
                  <h3 className="font-semibold text-sm text-white group-hover:text-cyan-300 transition">{s.title}</h3>
                  <p className="text-xs text-neutral-400">{s.subtitle}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* System Stats Footer */}
        <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-cyan-400/80 pt-8 border-t border-cyan-950/80 w-full font-mono">
          <div className="flex items-center gap-1.5">
            <span className={`w-2 h-2 rounded-full ${isIncognito ? 'bg-purple-400' : 'bg-cyan-400'} animate-ping`}></span>
            <span>{isIncognito ? 'Incognito Data Suppression Active' : 'Matrix Nova Engine Active'}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Cpu className="w-3.5 h-3.5 text-cyan-400" />
            <span>Google Search & Native Blue Core v4.2</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Shield className="w-3.5 h-3.5 text-blue-400" />
            <span>Zero-Log E2EE Security</span>
          </div>
        </div>

      </div>
    </div>
  );
}
