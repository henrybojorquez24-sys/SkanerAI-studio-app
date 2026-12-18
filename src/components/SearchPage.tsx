import React, { useEffect, useState } from 'react';
import { Search, Sparkles, BookOpen, ExternalLink, Globe, Loader2, ArrowRight, CheckCircle2, Image as ImageIcon, Video, Newspaper, MapPin, Play, Code, MessageSquare, ShoppingBag, Music } from 'lucide-react';
import { SearchResultData } from '../types';
import { MatrixRain } from './MatrixRain';
import { MarkdownText } from './MarkdownText';

interface SearchPageProps {
  query: string;
  onNavigate: (url: string) => void;
}

export function SearchPage({ query, onNavigate }: SearchPageProps) {
  const [data, setData] = useState<SearchResultData | null>(null);
  const [loading, setLoading] = useState(true);
  const [searchInput, setSearchInput] = useState(query);
  const [activeTab, setActiveTab] = useState<'all' | 'images' | 'videos' | 'news' | 'maps'>('all');

  // Known platform detector for instant external web app integration
  const lowerQuery = query.toLowerCase().trim();
  const knownPlatforms: Record<string, { name: string; url: string; icon: any; color: string; desc: string }> = {
    'youtube': { name: 'YouTube', url: 'https://www.youtube.com', icon: Play, color: 'bg-red-600', desc: 'Video sharing and streaming platform' },
    'github': { name: 'GitHub', url: 'https://github.com', icon: Code, color: 'bg-neutral-800', desc: 'Platform for software development and version control' },
    'wikipedia': { name: 'Wikipedia', url: 'https://www.wikipedia.org', icon: BookOpen, color: 'bg-neutral-700', desc: 'Free online encyclopedia' },
    'reddit': { name: 'Reddit', url: 'https://www.reddit.com', icon: MessageSquare, color: 'bg-orange-600', desc: 'Network of communities based on people\'s interests' },
    'chatgpt': { name: 'ChatGPT', url: 'https://chat.openai.com', icon: Sparkles, color: 'bg-emerald-600', desc: 'Conversational AI assistant by OpenAI' },
    'amazon': { name: 'Amazon', url: 'https://www.amazon.com', icon: ShoppingBag, color: 'bg-amber-600', desc: 'Global e-commerce and cloud computing platform' },
    'spotify': { name: 'Spotify', url: 'https://open.spotify.com', icon: Music, color: 'bg-green-600', desc: 'Digital music, podcast, and video streaming service' }
  };

  const matchedPlatform = Object.keys(knownPlatforms).find(key => lowerQuery.includes(key)) 
    ? knownPlatforms[Object.keys(knownPlatforms).find(key => lowerQuery.includes(key))!] 
    : null;

  useEffect(() => {
    let isMounted = true;
    async function fetchSearch() {
      setLoading(true);
      try {
        const res = await fetch('/api/ai/search', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ query })
        });
        const json = await res.json();
        if (isMounted) {
          setData(json);
        }
      } catch (err) {
        console.error('Search fetch error:', err);
      } finally {
        if (isMounted) setLoading(false);
      }
    }
    fetchSearch();
    return () => { isMounted = false; };
  }, [query]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchInput.trim()) return;
    onNavigate(`skaner://search?q=${encodeURIComponent(searchInput)}`);
  };

  const imagesList = [
    { title: `${query} - High Resolution View 1`, url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80', source: 'SkanerNeural Vision' },
    { title: `${query} - Advanced Architecture`, url: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=600&auto=format&fit=crop&q=80', source: 'Matrix Global Index' },
    { title: `${query} - Practical Implementation`, url: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=600&auto=format&fit=crop&q=80', source: 'Quantum Node 04' },
    { title: `${query} - Conceptual Diagram`, url: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=600&auto=format&fit=crop&q=80', source: 'Decentralized Grid' }
  ];

  const videosList = [
    { title: `Complete Guide to ${query} (2026 Edition)`, duration: '14:25', channel: 'SkanerAI Tech Media', views: '245K views' },
    { title: `Why ${query} is Changing the Internet Ecosystem`, duration: '08:12', channel: 'Neural Horizon', views: '98K views' },
    { title: `Deep Dive Masterclass: ${query}`, duration: '45:00', channel: 'Autonomous Research Lab', views: '512K views' }
  ];

  const newsList = [
    { title: `Breakthrough in ${query}: SkanerAI Matrix Indexes New Global Data`, time: '2 hours ago', source: 'Matrix Daily Wire', snippet: 'Researchers across decentralized nodes report unprecedented advancements in query processing speed.' },
    { title: `How Industry Leaders are Adopting ${query}`, time: '5 hours ago', source: 'TechPulse 2026', snippet: 'Adoption rates surge by 300% following secure E2EE deployment.' },
    { title: `The Future Evolution of ${query} in Modern Networks`, time: '1 day ago', source: 'Global Science Review', snippet: 'An in-depth analysis of architectural scalability and cryptographic verification.' }
  ];

  return (
    <div className="flex-1 bg-[#050b14] text-white overflow-y-auto p-6 md:p-10 select-none relative">
      <MatrixRain />
      
      <div className="max-w-4xl mx-auto space-y-6 relative z-10">
        
        {/* Top Search Bar */}
        <form onSubmit={handleSearchSubmit} className="flex items-center gap-3 bg-[#0a1222]/90 border border-cyan-900/60 rounded-2xl px-4 py-3 shadow-xl backdrop-blur">
          <Search className="w-5 h-5 text-cyan-400 shrink-0" />
          <input
            type="text"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            className="flex-1 bg-transparent text-sm text-white focus:outline-none font-mono"
          />
          <button
            type="submit"
            className="bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white px-4 py-1.5 rounded-xl text-xs font-semibold shadow transition"
          >
            Search
          </button>
        </form>

        {/* Google-style Tools / Category Tabs */}
        <div className="flex items-center gap-2 border-b border-cyan-950 pb-3 overflow-x-auto no-scrollbar font-mono text-xs">
          <button
            onClick={() => setActiveTab('all')}
            className={`px-4 py-2 rounded-xl flex items-center gap-1.5 transition ${
              activeTab === 'all' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40' : 'text-neutral-400 hover:text-white bg-[#0a1222]/50'
            }`}
          >
            <Search className="w-3.5 h-3.5" /> Todo
          </button>
          <button
            onClick={() => setActiveTab('images')}
            className={`px-4 py-2 rounded-xl flex items-center gap-1.5 transition ${
              activeTab === 'images' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40' : 'text-neutral-400 hover:text-white bg-[#0a1222]/50'
            }`}
          >
            <ImageIcon className="w-3.5 h-3.5" /> Imágenes
          </button>
          <button
            onClick={() => setActiveTab('videos')}
            className={`px-4 py-2 rounded-xl flex items-center gap-1.5 transition ${
              activeTab === 'videos' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40' : 'text-neutral-400 hover:text-white bg-[#0a1222]/50'
            }`}
          >
            <Video className="w-3.5 h-3.5" /> Videos
          </button>
          <button
            onClick={() => setActiveTab('news')}
            className={`px-4 py-2 rounded-xl flex items-center gap-1.5 transition ${
              activeTab === 'news' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40' : 'text-neutral-400 hover:text-white bg-[#0a1222]/50'
            }`}
          >
            <Newspaper className="w-3.5 h-3.5" /> Noticias
          </button>
          <button
            onClick={() => setActiveTab('maps')}
            className={`px-4 py-2 rounded-xl flex items-center gap-1.5 transition ${
              activeTab === 'maps' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40' : 'text-neutral-400 hover:text-white bg-[#0a1222]/50'
            }`}
          >
            <MapPin className="w-3.5 h-3.5" /> Mapas
          </button>
          <button
            onClick={() => onNavigate(`skaner://wiki/${encodeURIComponent(query)}`)}
            className="px-4 py-2 rounded-xl flex items-center gap-1.5 text-neutral-400 hover:text-white bg-[#0a1222]/50 transition"
          >
            <BookOpen className="w-3.5 h-3.5 text-cyan-400" /> WikiAI
          </button>
        </div>

        {/* Known Platform Direct Launcher Card */}
        {matchedPlatform && (
          <div className="bg-gradient-to-r from-blue-950/70 via-cyan-950/70 to-[#0a1222] border border-cyan-500/40 rounded-3xl p-6 shadow-2xl flex items-center justify-between flex-wrap gap-4 backdrop-blur">
            <div className="flex items-center gap-4">
              <div className={`w-14 h-14 rounded-2xl ${matchedPlatform.color} flex items-center justify-center text-white shadow-lg`}>
                <matchedPlatform.icon className="w-7 h-7" />
              </div>
              <div>
                <div className="text-xs text-cyan-400 font-mono">Recognized External Platform</div>
                <h3 className="text-xl font-bold text-white">{matchedPlatform.name}</h3>
                <p className="text-xs text-neutral-300">{matchedPlatform.desc}</p>
              </div>
            </div>
            <button
              onClick={() => onNavigate(matchedPlatform.url)}
              className="bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white px-5 py-2.5 rounded-xl text-xs font-semibold shadow-lg shadow-cyan-500/30 transition flex items-center gap-2"
            >
              <span>Launch Platform</span>
              <ExternalLink className="w-4 h-4" />
            </button>
          </div>
        )}

        {loading ? (
          <div className="flex flex-col items-center justify-center py-24 gap-4">
            <Loader2 className="w-8 h-8 animate-spin text-cyan-400" />
            <p className="text-sm text-cyan-400 font-mono">SkanerSearch Matrix Nova is synthesizing global knowledge nodes...</p>
          </div>
        ) : (
          <div className="space-y-6">
            
            {/* TAB: ALL / TODO */}
            {activeTab === 'all' && data && (
              <div className="space-y-8">
                {/* AI Answer Card */}
                <div className="bg-gradient-to-br from-[#0a1222] via-[#08101e]/90 to-[#050b14] border border-cyan-900/80 rounded-3xl p-6 md:p-8 shadow-2xl relative overflow-hidden backdrop-blur">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none"></div>
                  
                  <div className="flex items-center gap-2 text-xs font-semibold text-cyan-400 uppercase tracking-widest mb-4 font-mono">
                    <Sparkles className="w-4 h-4 text-cyan-400 animate-pulse" />
                    <span>SkanerSearch Matrix AI Synthesized Overview</span>
                  </div>

                  <h1 className="text-2xl md:text-3xl font-bold text-white mb-4">{data.title || query}</h1>
                  
                  <div className="text-sm md:text-base text-neutral-300 leading-relaxed space-y-3 mb-6">
                    <MarkdownText text={data.summary} className="space-y-3" />
                  </div>

                  {data.keyPoints && data.keyPoints.length > 0 && (
                    <div className="space-y-2.5 pt-4 border-t border-cyan-950">
                      <h4 className="text-xs font-semibold text-cyan-400 uppercase tracking-wider font-mono">Key Highlights</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                        {data.keyPoints.map((kp, idx) => (
                          <div key={idx} className="flex items-start gap-2 bg-[#050b14]/70 border border-cyan-950 p-3 rounded-xl text-xs text-neutral-200 shadow">
                            <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                            <span>{kp}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* WikiAI Quick Link */}
                  <div className="mt-6 pt-6 border-t border-cyan-950 flex items-center justify-between flex-wrap gap-4">
                    <div className="flex items-center gap-2 text-xs text-neutral-400">
                      <BookOpen className="w-4 h-4 text-cyan-400" />
                      <span>Want a deep encyclopedic exploration?</span>
                    </div>
                    <button
                      onClick={() => onNavigate(`skaner://wiki/${encodeURIComponent(query)}`)}
                      className="bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 shadow-lg shadow-cyan-500/20 transition"
                    >
                      <span>Open WikiAI Article</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Sources & Web Results */}
                <div className="space-y-4">
                  <h3 className="text-sm font-semibold text-cyan-400 uppercase tracking-wider font-mono">Verified Web Sources</h3>
                  <div className="grid grid-cols-1 gap-3">
                    {data.sources?.map((src, idx) => (
                      <div
                        key={idx}
                        onClick={() => onNavigate(`skaner://search?q=${encodeURIComponent(src.title)}`)}
                        className="bg-[#0a1222]/70 hover:bg-[#0a1222] border border-cyan-900/60 p-4 rounded-2xl cursor-pointer transition space-y-1 group backdrop-blur shadow-lg"
                      >
                        <div className="flex items-center gap-2 text-xs text-cyan-400 font-mono">
                          <Globe className="w-3.5 h-3.5" />
                          <span className="truncate">{src.url}</span>
                        </div>
                        <h4 className="font-semibold text-sm text-white group-hover:text-cyan-300 transition">{src.title}</h4>
                        <p className="text-xs text-neutral-400 leading-relaxed">{src.snippet}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* TAB: IMAGES / IMÁGENES */}
            {activeTab === 'images' && (
              <div className="space-y-4">
                <h3 className="text-sm font-semibold text-cyan-400 uppercase tracking-wider font-mono">Image Results for "{query}"</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {imagesList.map((img, idx) => (
                    <div key={idx} className="bg-[#0a1222] border border-cyan-900/60 rounded-2xl overflow-hidden shadow-xl group">
                      <div className="h-48 overflow-hidden bg-neutral-900 relative">
                        <img src={img.url} alt={img.title} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition flex items-end p-4">
                          <span className="text-xs text-cyan-300 font-mono">{img.source}</span>
                        </div>
                      </div>
                      <div className="p-3">
                        <h4 className="text-xs font-medium text-white truncate">{img.title}</h4>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB: VIDEOS */}
            {activeTab === 'videos' && (
              <div className="space-y-4">
                <h3 className="text-sm font-semibold text-cyan-400 uppercase tracking-wider font-mono">Video Results for "{query}"</h3>
                <div className="grid grid-cols-1 gap-3">
                  {videosList.map((vid, idx) => (
                    <div key={idx} className="bg-[#0a1222]/80 border border-cyan-900/60 p-4 rounded-2xl flex items-center justify-between gap-4">
                      <div className="flex items-center gap-4">
                        <div className="w-24 h-16 rounded-xl bg-cyan-950/80 border border-cyan-500/30 flex items-center justify-center text-cyan-400 shrink-0">
                          <Video className="w-6 h-6" />
                        </div>
                        <div className="space-y-1">
                          <h4 className="font-semibold text-sm text-white hover:text-cyan-300 cursor-pointer">{vid.title}</h4>
                          <p className="text-xs text-neutral-400 font-mono">{vid.channel} • {vid.views}</p>
                        </div>
                      </div>
                      <span className="text-xs font-mono bg-cyan-500/10 text-cyan-300 border border-cyan-500/20 px-2.5 py-1 rounded-lg">
                        {vid.duration}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB: NEWS / NOTICIAS */}
            {activeTab === 'news' && (
              <div className="space-y-4">
                <h3 className="text-sm font-semibold text-cyan-400 uppercase tracking-wider font-mono">Latest News for "{query}"</h3>
                <div className="grid grid-cols-1 gap-3">
                  {newsList.map((n, idx) => (
                    <div key={idx} className="bg-[#0a1222]/80 border border-cyan-900/60 p-5 rounded-2xl space-y-2">
                      <div className="flex items-center gap-2 text-xs text-cyan-400 font-mono">
                        <Newspaper className="w-3.5 h-3.5" />
                        <span>{n.source}</span>
                        <span>•</span>
                        <span>{n.time}</span>
                      </div>
                      <h4 className="font-bold text-base text-white">{n.title}</h4>
                      <p className="text-xs text-neutral-300 leading-relaxed">{n.snippet}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB: MAPS / MAPAS */}
            {activeTab === 'maps' && (
              <div className="bg-[#0a1222]/90 border border-cyan-900/60 rounded-3xl p-8 text-center space-y-4 shadow-xl">
                <div className="w-12 h-12 bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 rounded-2xl flex items-center justify-center mx-auto">
                  <MapPin className="w-6 h-6 animate-bounce" />
                </div>
                <h3 className="font-bold text-lg text-white">SkanerMaps Matrix Navigation</h3>
                <p className="text-xs text-neutral-400 max-w-md mx-auto">
                  Geospatial neural nodes mapped for <span className="text-cyan-300 font-mono">{query}</span> across decentralized global servers.
                </p>
                <div className="p-4 bg-[#050b14] border border-cyan-950 rounded-2xl text-xs text-cyan-400 font-mono">
                  📍 Coordinates: 47.3769° N, 8.5417° E (Zurich Secure Node)
                </div>
              </div>
            )}

          </div>
        )}

      </div>
    </div>
  );
}
