import React, { useEffect, useState } from 'react';
import { BookOpen, Sparkles, Volume2, Globe, Clock, CheckCircle2, Loader2, ArrowLeft, Share2, Bookmark } from 'lucide-react';
import { WikiData } from '../types';
import { MatrixRain } from './MatrixRain';

interface WikiPageProps {
  topic: string;
  onNavigate: (url: string) => void;
}

export function WikiPage({ topic, onNavigate }: WikiPageProps) {
  const [data, setData] = useState<WikiData | null>(null);
  const [loading, setLoading] = useState(true);
  const [isReading, setIsReading] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState('English');

  useEffect(() => {
    let isMounted = true;
    async function fetchWiki() {
      setLoading(true);
      try {
        const res = await fetch('/api/ai/wiki', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ topic })
        });
        const json = await res.json();
        if (isMounted) {
          setData(json);
        }
      } catch (err) {
        console.error('WikiAI fetch error:', err);
      } finally {
        if (isMounted) setLoading(false);
      }
    }
    fetchWiki();
    return () => { isMounted = false; };
  }, [topic]);

  const toggleReadAloud = () => {
    if ('speechSynthesis' in window) {
      if (isReading) {
        window.speechSynthesis.cancel();
        setIsReading(false);
      } else {
        const text = `${data?.title}. ${data?.overview}. ${data?.sections?.map(s => s.heading + '. ' + s.content).join(' ')}`;
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.onend = () => setIsReading(false);
        window.speechSynthesis.speak(utterance);
        setIsReading(true);
      }
    }
  };

  return (
    <div className="flex-1 bg-[#050b14] text-white overflow-y-auto p-6 md:p-12 select-none relative">
      <MatrixRain />

      <div className="max-w-5xl mx-auto space-y-8 relative z-10">
        
        {/* Top Header Bar */}
        <div className="flex items-center justify-between border-b border-cyan-950 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-blue-600 to-cyan-500 flex items-center justify-center shadow-lg shadow-cyan-500/30">
              <BookOpen className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-cyan-400 uppercase tracking-widest font-mono">
                <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
                <span>WikiAI Matrix Autonomous Encyclopedia</span>
              </div>
              <h1 className="text-xl font-bold text-white">Verified Matrix Knowledge Node</h1>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={toggleReadAloud}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-medium transition ${
                isReading
                  ? 'bg-rose-600 hover:bg-rose-500 text-white shadow-lg shadow-rose-600/20'
                  : 'bg-[#0a1222] hover:bg-cyan-950/60 border border-cyan-900 text-neutral-300'
              }`}
            >
              <Volume2 className="w-4 h-4 text-cyan-400" />
              <span>{isReading ? 'Stop Reading' : 'Read Aloud'}</span>
            </button>

            <select
              value={selectedLanguage}
              onChange={(e) => setSelectedLanguage(e.target.value)}
              className="bg-[#0a1222] border border-cyan-900 text-neutral-300 text-xs rounded-xl px-3 py-2 focus:outline-none font-mono"
            >
              <option>English</option>
              <option>Español</option>
              <option>Français</option>
              <option>Deutsch</option>
              <option>日本語</option>
            </select>
          </div>
        </div>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-28 gap-4 font-mono">
            <Loader2 className="w-8 h-8 animate-spin text-cyan-400" />
            <p className="text-sm text-cyan-400 font-medium">WikiAI Matrix Neural Core is compiling decentralized record for "{topic}"...</p>
          </div>
        ) : data ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Main Article Content */}
            <div className="lg:col-span-2 space-y-8">
              
              <div className="space-y-3">
                <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white">{data.title}</h1>
                {data.subtitle && <p className="text-sm text-cyan-400/80 font-medium font-mono">{data.subtitle}</p>}
              </div>

              {/* Overview */}
              <div className="bg-[#0a1222]/80 border border-cyan-900/60 p-6 rounded-3xl text-sm leading-relaxed text-neutral-200 shadow-xl space-y-4 backdrop-blur">
                <p>{data.overview}</p>
              </div>

              {/* Sections */}
              {data.sections && data.sections.map((sec, idx) => (
                <div key={idx} className="space-y-3 pt-4 border-t border-cyan-950">
                  <h2 className="text-xl font-bold text-white flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-cyan-400"></span>
                    {sec.heading}
                  </h2>
                  <p className="text-sm text-neutral-300 leading-relaxed">{sec.content}</p>
                </div>
              ))}

              {/* Timeline */}
              {data.timeline && data.timeline.length > 0 && (
                <div className="space-y-4 pt-6 border-t border-cyan-950">
                  <h3 className="text-sm font-semibold text-cyan-400 uppercase tracking-widest flex items-center gap-2 font-mono">
                    <Clock className="w-4 h-4" />
                    <span>Matrix Historical Milestone Timeline</span>
                  </h3>
                  <div className="space-y-3 pl-4 border-l-2 border-cyan-500/40">
                    {data.timeline.map((item, idx) => (
                      <div key={idx} className="space-y-1">
                        <span className="text-xs font-bold text-cyan-300 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/20 font-mono">{item.year}</span>
                        <p className="text-xs text-neutral-300">{item.event}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* References */}
              {data.references && data.references.length > 0 && (
                <div className="space-y-3 pt-6 border-t border-cyan-950 text-xs text-neutral-500 font-mono">
                  <h4 className="font-semibold text-neutral-400 uppercase tracking-wider">Verified Matrix References</h4>
                  <ul className="list-disc pl-4 space-y-1">
                    {data.references.map((ref, idx) => (
                      <li key={idx}>{ref}</li>
                    ))}
                  </ul>
                </div>
              )}

            </div>

            {/* Sidebar Infobox */}
            <div className="space-y-6">
              {data.infobox && data.infobox.length > 0 && (
                <div className="bg-[#0a1222]/80 border border-cyan-900/60 rounded-3xl p-6 shadow-xl space-y-4 backdrop-blur">
                  <h3 className="font-semibold text-sm text-cyan-400 border-b border-cyan-950 pb-3 flex items-center gap-2 font-mono">
                    <Sparkles className="w-4 h-4" />
                    <span>Quick Facts Infobox</span>
                  </h3>
                  <div className="space-y-3 text-xs">
                    {data.infobox.map((info, idx) => (
                      <div key={idx} className="flex justify-between gap-4 border-b border-cyan-950/60 pb-2">
                        <span className="text-neutral-400 font-medium">{info.label}</span>
                        <span className="text-white text-right font-semibold font-mono">{info.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* SkanerAI Navigation Suggestion */}
              <div className="bg-gradient-to-br from-blue-950/40 to-cyan-950/40 border border-cyan-500/30 rounded-3xl p-6 shadow-xl space-y-3 backdrop-blur">
                <h4 className="font-semibold text-sm text-cyan-300">Explore Connected Nodes</h4>
                <p className="text-xs text-neutral-400">Discover related knowledge nodes synthesized by WikiAI Matrix.</p>
                <div className="space-y-2 pt-2">
                  <button
                    onClick={() => onNavigate('skaner://wiki/Artificial Intelligence')}
                    className="w-full text-left px-3 py-2 rounded-xl bg-[#050b14] hover:bg-cyan-950/50 border border-cyan-900/60 text-xs text-neutral-200 transition font-mono"
                  >
                    Artificial Intelligence
                  </button>
                  <button
                    onClick={() => onNavigate('skaner://wiki/Quantum Computing')}
                    className="w-full text-left px-3 py-2 rounded-xl bg-[#050b14] hover:bg-cyan-950/50 border border-cyan-900/60 text-xs text-neutral-200 transition font-mono"
                  >
                    Quantum Computing
                  </button>
                </div>
              </div>
            </div>

          </div>
        ) : (
          <div className="text-center py-16 text-neutral-400">WikiAI article unavailable.</div>
        )}

      </div>
    </div>
  );
}
