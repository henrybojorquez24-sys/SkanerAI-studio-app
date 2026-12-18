import React, { useState } from 'react';
import { 
  Search, Shield, Lock, Globe, Sparkles, Flame, Key, EyeOff, 
  Fingerprint, ExternalLink, ArrowUpRight, ArrowRight, Share2, 
  Settings, ChevronDown, CheckCircle2, Mic, Paperclip, RefreshCw, 
  Maximize2, ShieldAlert, Cpu, Database, LayoutGrid, Terminal, Send,
  FileText, Image as ImageIcon, MapPin, Archive, Radio, Activity
} from 'lucide-react';
import { SXCNetModal } from './SXCNetModal';
import { QuantumCryptoModal } from './QuantumCryptoModal';
import { FingerprintControlModal } from './FingerprintControlModal';
import { StudioWebsXxModal } from './StudioWebsXxModal';
import { AppsModal } from './AppsModal';

interface IncognitoCoverPageProps {
  onNavigate: (url: string) => void;
  userEmail: string;
}

export function IncognitoCoverPage({ onNavigate, userEmail }: IncognitoCoverPageProps) {
  // Modal states
  const [isSXCNetOpen, setIsSXCNetOpen] = useState(false);
  const [isQuantumOpen, setIsQuantumOpen] = useState(false);
  const [isFingerprintOpen, setIsFingerprintOpen] = useState(false);
  const [isWebsXxOpen, setIsWebsXxOpen] = useState(false);
  const [isAppsModalOpen, setIsAppsModalOpen] = useState(false);
  const [viewOriginalImageModal, setViewOriginalImageModal] = useState(false);

  // Search state
  const [searchQuery, setSearchQuery] = useState('');
  const [searchTab, setSearchTab] = useState<'todo' | 'noticias' | 'imagenes' | 'mapas' | 'archivos'>('todo');

  // Creador Privado state
  const [creatorInput, setCreatorInput] = useState('');
  const [creatorResult, setCreatorResult] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  // Private mode toggle
  const [isPrivateActive, setIsPrivateActive] = useState(true);
  const [trackersBlocked, setTrackersBlocked] = useState(128);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    onNavigate(`skaner://search?q=${encodeURIComponent(searchQuery)}`);
  };

  const handleCreatorSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!creatorInput.trim()) return;

    setIsGenerating(true);
    setCreatorResult(null);

    try {
      const res = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [{ role: 'user', content: creatorInput }],
          pageContext: 'SkanerAI Incógnito - Creador Privado (Zero-trace session)'
        })
      });
      const data = await res.json();
      setCreatorResult(data.reply || 'Respuesta generada en sesión efímera privada sin registros.');
    } catch {
      setCreatorResult(
        `[SkanerAI Creador Privado DEMO]: Tu consulta sobre "${creatorInput}" ha sido procesada en el entorno seguro de memoria volátil. 0 datos almacenados en disco ni en la nube.`
      );
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="flex-1 bg-[#020611] text-white flex flex-col overflow-y-auto select-none relative font-sans">
      
      {/* Background Graphic: Earth Hologram & Cyber Aura with image overlay */}
      <div 
        className="fixed inset-0 pointer-events-none opacity-20 bg-center bg-cover mix-blend-screen z-0"
        style={{ backgroundImage: `url('/assets/aistudio/1000011920_0_h3xo_c1ee428d.jpg')` }}
      />
      
      <div className="relative z-10 flex flex-col min-h-full">
        
        {/* TOP BRAND HEADER (From Screenshot) */}
        <div className="bg-[#050b18]/90 border-b border-cyan-950/80 px-4 py-3 backdrop-blur-md flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-amber-500 via-orange-600 to-rose-600 flex items-center justify-center shadow-lg shadow-orange-500/20 text-white shrink-0">
              <Flame className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-base tracking-tight text-white font-mono">SkanerAI</span>
                <span className="text-[10px] bg-cyan-500/10 text-cyan-300 border border-cyan-500/20 px-2 py-0.5 rounded-full font-mono">
                  Incógnito
                </span>
                <span className="text-[10px] bg-amber-500/15 text-amber-300 border border-amber-500/30 px-2 py-0.5 rounded-full font-bold">
                  DEMO PROTOTYPE
                </span>
              </div>
              <p className="text-[11px] text-neutral-400 hidden sm:block">
                La app de mensajería y navegación más rápida, privada y segura. 100% sin rastreo (Modo DEMO).
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Real External Links quick access */}
            <a
              href="https://sistemobile.ai.studio/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 rounded-xl bg-cyan-950/70 hover:bg-cyan-900/80 text-cyan-300 border border-cyan-500/40 text-xs font-semibold flex items-center gap-1.5 transition shadow"
              title="Abrir Sistemobile en pestaña nueva"
            >
              <span>Sistemobile</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>

            <a
              href="https://msn-digital.ai.studio/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 rounded-xl bg-blue-950/70 hover:bg-blue-900/80 text-blue-300 border border-blue-500/40 text-xs font-semibold flex items-center gap-1.5 transition shadow"
              title="Abrir MSN Correo Digital en pestaña nueva"
            >
              <span>MSN Correo Digital</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>

            {/* Muse de Meta - Acceso Superior Activo */}
            <a
              href="https://sistemobile.ai.studio/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 rounded-xl bg-purple-950/70 hover:bg-purple-900/80 text-purple-300 border border-purple-500/40 text-xs font-semibold flex items-center gap-1.5 transition shadow"
              title="Entrar a Muse de Meta — Asistente personal de Gadrael"
            >
              <Sparkles className="w-3.5 h-3.5 text-purple-400" />
              <span>Muse de Meta</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>

            {/* Original Image Toggle button */}
            <button
              onClick={() => setViewOriginalImageModal(true)}
              className="px-2.5 py-1.5 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-neutral-300 border border-neutral-700/80 text-xs font-medium flex items-center gap-1 transition"
              title="Ver portada original adjunta"
            >
              <Maximize2 className="w-3.5 h-3.5 text-cyan-400" />
              <span className="hidden md:inline">Ver Portada HD</span>
            </button>

            {/* Action Badges */}
            <div className="flex items-center gap-1.5 pl-1 border-l border-cyan-950">
              <button 
                onClick={() => setIsQuantumOpen(true)}
                className="p-1.5 text-neutral-400 hover:text-cyan-300 hover:bg-cyan-950/40 rounded-lg transition"
                title="Seguridad & Cifrado"
              >
                <Lock className="w-4 h-4 text-cyan-400" />
              </button>
              <button 
                onClick={() => setIsAppsModalOpen(true)}
                className="p-1.5 text-neutral-400 hover:text-cyan-300 hover:bg-cyan-950/40 rounded-lg transition"
                title="Apps & Enlaces"
              >
                <Share2 className="w-4 h-4" />
              </button>
              
              <div 
                onClick={() => setIsAppsModalOpen(true)}
                className="flex items-center gap-1 px-2 py-1 rounded-xl bg-cyan-950/50 border border-cyan-900/60 cursor-pointer text-xs"
              >
                <div className="w-5 h-5 rounded-md bg-gradient-to-tr from-cyan-600 to-blue-600 flex items-center justify-center text-[10px] font-bold text-white">
                  HB
                </div>
                <ChevronDown className="w-3 h-3 text-neutral-400" />
              </div>

              {/* SXc Flame Badge */}
              <button
                onClick={() => setIsWebsXxOpen(true)}
                className="flex items-center gap-1 px-2.5 py-1 rounded-xl bg-gradient-to-r from-amber-600/30 to-orange-600/30 border border-orange-500/50 text-orange-300 hover:text-white transition shadow-sm font-mono text-xs font-bold"
                title="studio websXx • SXc Group"
              >
                <Flame className="w-3.5 h-3.5 text-orange-400" />
                <span>SXc</span>
              </button>
            </div>
          </div>
        </div>

        {/* SIMULATED OMNIBAR HEADER (From Screenshot: aistudio.google.com/privatesearch) */}
        <div className="bg-[#030814] px-4 py-2 border-b border-cyan-950/60 flex items-center justify-between text-xs font-mono text-neutral-400">
          <div className="flex items-center gap-2 flex-1 max-w-xl mx-auto bg-[#071021] border border-cyan-900/70 rounded-xl px-3 py-1 shadow-inner text-center justify-center">
            <Lock className="w-3 h-3 text-emerald-400 shrink-0" />
            <span className="text-cyan-300 truncate">aistudio.google.com/privatesearch</span>
            <span className="text-[10px] bg-emerald-500/20 text-emerald-300 px-1.5 py-0.2 rounded font-sans">Seguro (Demo)</span>
          </div>
        </div>

        {/* TRANSPARENT DEMO NOTICE BANNER (Strict instruction compliance) */}
        <div className="bg-amber-950/40 border-b border-amber-500/30 px-4 py-2 text-xs text-amber-200 flex items-center justify-center gap-2 text-center">
          <ShieldAlert className="w-4 h-4 text-amber-400 shrink-0" />
          <span>
            <strong>Aviso de Transparencia (DEMO):</strong> Las tecnologías de <strong>VPN</strong>, <strong>Cifrado Cuántico</strong> y <strong>Sin Rastreo</strong> se presentan como prototipo interactivo conceptual. No afirmamos protección militar real ni anonimato en redes externas sin conexión a infraestructura física dedicada.
          </span>
        </div>

        {/* MAIN BODY WITH SIDEBAR AND CENTRAL PORTAL */}
        <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
          
          {/* LEFT SIDEBAR NAVIGATION (Matching Screenshot) */}
          <aside className="w-full md:w-56 bg-[#040916]/95 border-b md:border-b-0 md:border-r border-cyan-950/80 p-4 flex flex-col justify-between shrink-0 overflow-y-auto">
            <div className="space-y-4">
              
              {/* SXC-net Button (Prominent top button) */}
              <button
                onClick={() => setIsSXCNetOpen(true)}
                className="w-full py-2.5 px-4 rounded-2xl bg-gradient-to-r from-cyan-600/30 via-blue-600/30 to-indigo-600/30 hover:from-cyan-600/40 hover:to-indigo-600/40 border border-cyan-500/50 text-cyan-300 hover:text-white font-mono font-bold text-xs tracking-wider transition shadow-lg shadow-cyan-950/50 flex items-center justify-between"
              >
                <span>SXC-net</span>
                <span className="text-[9px] bg-amber-500/20 text-amber-300 px-1.5 py-0.5 rounded">DEMO</span>
              </button>

              {/* Navigation items */}
              <div className="space-y-1 text-xs">
                <button
                  onClick={() => setIsAppsModalOpen(true)}
                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-neutral-300 hover:text-white hover:bg-cyan-950/50 transition font-medium text-left"
                >
                  <Terminal className="w-4 h-4 text-cyan-400" />
                  <span>Playground</span>
                </button>

                <button
                  onClick={() => onNavigate('skaner://search?q=Ultimas+Búsquedas')}
                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-neutral-300 hover:text-white hover:bg-cyan-950/50 transition font-medium text-left"
                >
                  <ClockIcon className="w-4 h-4 text-neutral-400" />
                  <span>Historial</span>
                </button>

                <button
                  onClick={() => setIsPrivateActive(!isPrivateActive)}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-xl transition font-medium text-left ${
                    isPrivateActive 
                      ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-sm'
                      : 'text-neutral-300 hover:text-white hover:bg-cyan-950/50'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <EyeOff className="w-4 h-4 text-cyan-400" />
                    <span>Privado</span>
                  </div>
                  <span className="text-[10px] text-emerald-400 font-mono font-bold">● ON</span>
                </button>

                <button
                  onClick={() => { setSearchQuery(''); setSearchTab('todo'); }}
                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-neutral-300 hover:text-white hover:bg-cyan-950/50 transition font-medium text-left"
                >
                  <Search className="w-4 h-4 text-cyan-400" />
                  <span>Nueva búsqueda</span>
                </button>

                <button
                  onClick={() => setIsAppsModalOpen(true)}
                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-cyan-300 hover:text-white hover:bg-cyan-950/50 transition font-semibold text-left"
                >
                  <LayoutGrid className="w-4 h-4 text-cyan-400" />
                  <span>+ Mis apps</span>
                </button>

                <button
                  onClick={() => onNavigate('skaner://search?q=Galeria+Segura+SkanerAI')}
                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-neutral-300 hover:text-white hover:bg-cyan-950/50 transition font-medium text-left"
                >
                  <ImageIcon className="w-4 h-4 text-neutral-400" />
                  <span>Galería Segura</span>
                </button>

                <button
                  onClick={() => setIsAppsModalOpen(true)}
                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-neutral-300 hover:text-white hover:bg-cyan-950/50 transition font-medium text-left"
                >
                  <FileText className="w-4 h-4 text-neutral-400" />
                  <span>Pasaporte del 2026</span>
                </button>
              </div>

              {/* Herramientas section */}
              <div className="pt-3 border-t border-cyan-950/80 space-y-1">
                <div className="text-[10px] uppercase tracking-wider text-neutral-500 font-mono px-3">
                  Herramientas
                </div>
                <button
                  onClick={() => onNavigate('skaner://studio')}
                  className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-neutral-300 hover:text-white hover:bg-cyan-950/50 transition font-medium text-left text-xs"
                >
                  <div className="flex items-center gap-2">
                    <Activity className="w-4 h-4 text-cyan-400" />
                    <span>Dashboard</span>
                  </div>
                  <span className="text-[10px] text-emerald-400 font-mono">En vivo</span>
                </button>
                <button
                  onClick={() => onNavigate('skaner://wiki/SkanerAI%20Documentacion')}
                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-neutral-300 hover:text-white hover:bg-cyan-950/50 transition font-medium text-left text-xs"
                >
                  <FileText className="w-4 h-4 text-neutral-400" />
                  <span>Documentación</span>
                </button>
              </div>
            </div>

            {/* Bottom status widget (From Screenshot) */}
            <div className="mt-6 p-3 bg-[#060e1f] border border-cyan-900/60 rounded-2xl text-[11px] space-y-1">
              <div className="flex items-center gap-2 text-cyan-400 font-semibold">
                <Shield className="w-3.5 h-3.5 text-cyan-400" />
                <span>Conexión segura</span>
              </div>
              <p className="text-neutral-400 font-mono text-[10px]">
                VPN activa (Demo) • IP protegida
              </p>
              <div className="pt-1 text-[9px] text-amber-300/80 font-mono">
                [Modo Simulación DEMO]
              </div>
            </div>
          </aside>

          {/* CENTRAL CONTENT VIEWPORT */}
          <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 space-y-8 flex flex-col items-center">
            
            <div className="w-full max-w-4xl mx-auto space-y-7 my-auto">
              
              {/* Title Section (Matching screenshot: Skaner 🔥 SXc Incógnito 🛡️) */}
              <div className="text-center space-y-3">
                <div className="flex items-center justify-center gap-2 text-2xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white">
                  <span>Skaner</span>
                  <span className="inline-flex items-center justify-center px-2 py-0.5 rounded-lg bg-orange-600/30 border border-orange-500/50 text-orange-400 text-lg sm:text-2xl font-mono">
                    🔥 SXc
                  </span>
                  <span>Incógnito</span>
                  <Shield className="w-6 h-6 sm:w-8 sm:h-8 text-cyan-400 ml-1 inline-block" />
                </div>
                
                <p className="text-xs sm:text-sm text-neutral-300 max-w-2xl mx-auto leading-relaxed">
                  Buscador privado autónomo • Integración con Google • Encriptación de extremo a extremo • Sin almacenamiento de datos
                </p>
              </div>

              {/* BUSCADOR PRIVADO (Search Omnibox from screenshot) */}
              <form onSubmit={handleSearchSubmit} className="w-full max-w-3xl mx-auto space-y-3">
                <div className="flex items-center bg-[#071124]/90 border-2 border-cyan-500/40 focus-within:border-cyan-400 rounded-2xl px-4 py-3 shadow-2xl backdrop-blur-md gap-3 transition">
                  <Search className="w-5 h-5 text-cyan-400 shrink-0" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Buscar de forma privada con Google o SkanerSearch..."
                    className="flex-1 bg-transparent text-sm text-white placeholder-neutral-400 focus:outline-none font-mono"
                    autoFocus
                  />
                  
                  {/* sxcanredPriv Pill */}
                  <span className="hidden sm:inline-block px-2.5 py-1 rounded-lg bg-cyan-950 text-cyan-300 border border-cyan-800 text-[11px] font-mono">
                    sxcanredPriv
                  </span>

                  {/* Privado button */}
                  <button
                    type="submit"
                    className="px-4 py-1.5 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-semibold text-xs shadow-lg shadow-cyan-500/20 transition flex items-center gap-1.5 shrink-0"
                  >
                    <span>Privado</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Filter Tabs (From Screenshot: Todo, Web Noticias, Imágenes, Mapas, Archivos) */}
                <div className="flex items-center justify-center gap-2 overflow-x-auto no-scrollbar py-1 text-xs font-mono">
                  <button
                    type="button"
                    onClick={() => setSearchTab('todo')}
                    className={`px-3 py-1.5 rounded-xl flex items-center gap-1.5 transition ${
                      searchTab === 'todo'
                        ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow'
                        : 'text-neutral-400 hover:text-white bg-[#071124]/60'
                    }`}
                  >
                    <Search className="w-3.5 h-3.5" />
                    <span>Todo</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSearchTab('noticias')}
                    className={`px-3 py-1.5 rounded-xl flex items-center gap-1.5 transition ${
                      searchTab === 'noticias'
                        ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow'
                        : 'text-neutral-400 hover:text-white bg-[#071124]/60'
                    }`}
                  >
                    <Globe className="w-3.5 h-3.5" />
                    <span>Web Noticias</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSearchTab('imagenes')}
                    className={`px-3 py-1.5 rounded-xl flex items-center gap-1.5 transition ${
                      searchTab === 'imagenes'
                        ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow'
                        : 'text-neutral-400 hover:text-white bg-[#071124]/60'
                    }`}
                  >
                    <ImageIcon className="w-3.5 h-3.5" />
                    <span>Imágenes</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSearchTab('mapas')}
                    className={`px-3 py-1.5 rounded-xl flex items-center gap-1.5 transition ${
                      searchTab === 'mapas'
                        ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow'
                        : 'text-neutral-400 hover:text-white bg-[#071124]/60'
                    }`}
                  >
                    <MapPin className="w-3.5 h-3.5" />
                    <span>Mapas</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSearchTab('archivos')}
                    className={`px-3 py-1.5 rounded-xl flex items-center gap-1.5 transition ${
                      searchTab === 'archivos'
                        ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow'
                        : 'text-neutral-400 hover:text-white bg-[#071124]/60'
                    }`}
                  >
                    <Archive className="w-3.5 h-3.5" />
                    <span>Archivos</span>
                  </button>
                </div>
              </form>

              {/* 4 CORE HIGHLIGHT CARDS (Matching Screenshot exactly) */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
                
                {/* CARD 1: Google Integration Hub */}
                <div
                  onClick={() => onNavigate('skaner://google')}
                  className="group bg-[#061022]/85 hover:bg-[#09152e] border border-cyan-900/60 hover:border-cyan-400/80 p-5 rounded-3xl cursor-pointer transition shadow-xl space-y-3 backdrop-blur"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-2xl bg-blue-500/15 border border-blue-500/30 flex items-center justify-center text-blue-400 shadow">
                        <span className="font-bold text-lg font-serif">G</span>
                      </div>
                      <h3 className="font-bold text-base text-white group-hover:text-cyan-300 transition">
                        Google Integration Hub
                      </h3>
                    </div>
                    <ArrowRight className="w-4 h-4 text-cyan-400 group-hover:translate-x-1 transition" />
                  </div>
                  
                  <p className="text-xs text-neutral-300 leading-relaxed">
                    Resultados en tiempo real • Sin cookies • Enlace protegido con la cuenta de Google.
                  </p>

                  <div className="flex items-center gap-2 pt-2 border-t border-cyan-950 text-[11px] font-mono">
                    <span className="px-2.5 py-0.5 rounded-lg bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 font-semibold">
                      Conectado • Seguro
                    </span>
                    <span className="text-neutral-400">Última búsqueda: hace 2s</span>
                  </div>
                </div>

                {/* CARD 2: Cifrado Quantum-AI */}
                <div
                  onClick={() => setIsQuantumOpen(true)}
                  className="group bg-[#061022]/85 hover:bg-[#09152e] border border-cyan-900/60 hover:border-indigo-400/80 p-5 rounded-3xl cursor-pointer transition shadow-xl space-y-3 backdrop-blur"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-2xl bg-indigo-500/15 border border-indigo-500/30 flex items-center justify-center text-indigo-400 shadow">
                        <Lock className="w-5 h-5" />
                      </div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-bold text-base text-white group-hover:text-indigo-300 transition">
                          Cifrado Quantum-AI
                        </h3>
                        <span className="text-[9px] bg-amber-500/20 text-amber-300 px-1.5 py-0.5 rounded font-mono font-bold">
                          DEMO
                        </span>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-indigo-400 group-hover:translate-x-1 transition" />
                  </div>
                  
                  <p className="text-xs text-neutral-300 leading-relaxed">
                    Motor de búsqueda cifrado • Protocolo privado SXc resistente a criptoanálisis cuántico (Simulación Demo).
                  </p>

                  <div className="flex items-center gap-2 pt-2 border-t border-cyan-950 text-[11px] font-mono">
                    <span className="px-2.5 py-0.5 rounded-lg bg-indigo-500/15 text-indigo-300 border border-indigo-500/30 font-semibold">
                      Activo • 256-bit AES
                    </span>
                    <span className="text-neutral-400">Simulación interactiva</span>
                  </div>
                </div>

                {/* CARD 3: Modo Privado */}
                <div
                  onClick={() => setIsPrivateActive(!isPrivateActive)}
                  className="group bg-[#061022]/85 hover:bg-[#09152e] border border-cyan-900/60 hover:border-purple-400/80 p-5 rounded-3xl cursor-pointer transition shadow-xl space-y-3 backdrop-blur"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-2xl bg-purple-500/15 border border-purple-500/30 flex items-center justify-center text-purple-400 shadow">
                        <EyeOff className="w-5 h-5" />
                      </div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-bold text-base text-white group-hover:text-purple-300 transition">
                          Modo Privado
                        </h3>
                        <span className="text-[9px] bg-amber-500/20 text-amber-300 px-1.5 py-0.5 rounded font-mono font-bold">
                          DEMO
                        </span>
                      </div>
                    </div>
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold font-mono ${isPrivateActive ? 'bg-emerald-500/20 text-emerald-300' : 'bg-neutral-800 text-neutral-400'}`}>
                      {isPrivateActive ? 'Activo' : 'Inactivo'}
                    </span>
                  </div>
                  
                  <p className="text-xs text-neutral-300 leading-relaxed">
                    No guarda historial • Sin logs • VPN integrada simulada para pruebas sin persistencia.
                  </p>

                  <div className="flex items-center gap-2 pt-2 border-t border-cyan-950 text-[11px] font-mono">
                    <span className="px-2.5 py-0.5 rounded-lg bg-cyan-500/15 text-cyan-300 border border-cyan-500/30 font-semibold">
                      0 Logs Locales
                    </span>
                    <span className="text-neutral-400">VPN de prueba (no física)</span>
                  </div>
                </div>

                {/* CARD 4: Control de Huella Digital */}
                <div
                  onClick={() => setIsFingerprintOpen(true)}
                  className="group bg-[#061022]/85 hover:bg-[#09152e] border border-cyan-900/60 hover:border-emerald-400/80 p-5 rounded-3xl cursor-pointer transition shadow-xl space-y-3 backdrop-blur"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shadow">
                        <Fingerprint className="w-5 h-5" />
                      </div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-bold text-base text-white group-hover:text-emerald-300 transition">
                          Control de Huella Digital
                        </h3>
                        <span className="text-[9px] bg-amber-500/20 text-amber-300 px-1.5 py-0.5 rounded font-mono font-bold">
                          DEMO
                        </span>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-emerald-400 group-hover:translate-x-1 transition" />
                  </div>
                  
                  <p className="text-xs text-neutral-300 leading-relaxed">
                    Bloqueo rastreadores • Anti-tracking • Bloqueados: {trackersBlocked} scripts de perfilado digital.
                  </p>

                  <div className="flex items-center gap-2 pt-2 border-t border-cyan-950 text-[11px] font-mono">
                    <span className="px-2.5 py-0.5 rounded-lg bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 font-semibold">
                      Protección activa
                    </span>
                    <span className="text-neutral-400">Filtro Canvas + WebGL</span>
                  </div>
                </div>

              </div>

              {/* TARJETA COMPLETA: Muse de Meta (Asistente Personal de Gadrael) */}
              <div className="w-full bg-gradient-to-r from-[#0c102b]/95 via-[#09132a]/95 to-[#071124]/95 border border-purple-500/40 hover:border-purple-400/80 rounded-3xl p-6 shadow-2xl backdrop-blur transition space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-start sm:items-center gap-4">
                    <div className="w-13 h-13 rounded-2xl bg-gradient-to-tr from-purple-600 via-indigo-600 to-pink-600 flex items-center justify-center text-white shadow-xl shadow-purple-500/25 shrink-0">
                      <Sparkles className="w-7 h-7 text-white" />
                    </div>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] uppercase tracking-wider font-mono px-2 py-0.5 rounded bg-purple-500/20 text-purple-300 border border-purple-500/30 font-bold">
                          Asistente AI Activo
                        </span>
                        <span className="text-[10px] text-emerald-400 font-mono flex items-center gap-1">
                          ● Conectado
                        </span>
                      </div>
                      <h3 className="text-xl font-extrabold text-white tracking-tight">
                        Muse de Meta
                      </h3>
                      <p className="text-xs text-neutral-300 max-w-2xl leading-relaxed">
                        Muse es el asistente personal de Gadrael y le ayuda a investigar, organizar, crear y resolver tareas en la web.
                      </p>
                    </div>
                  </div>

                  <a
                    href="https://sistemobile.ai.studio/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-3 rounded-2xl bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold text-xs shadow-lg shadow-purple-600/30 transition flex items-center justify-center gap-2 shrink-0 group"
                  >
                    <span>Entrar a Muse de Meta</span>
                    <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition" />
                  </a>
                </div>

                <div className="pt-3 border-t border-purple-950/80 flex items-center justify-between flex-wrap gap-2 text-[11px] font-mono text-purple-300/80">
                  <div className="flex items-center gap-2">
                    <Globe className="w-3.5 h-3.5 text-purple-400" />
                    <span>Entrada oficial: https://sistemobile.ai.studio/</span>
                  </div>
                  <span className="text-neutral-400">Entorno seguro • Nueva pestaña</span>
                </div>
              </div>

              {/* FLOATING SIGNATURE & CREADOR PRIVADO CARD (Matching Screenshot) */}
              <div className="relative w-full pt-4 space-y-3">
                
                {/* Stylized studio websXx watermark & badge */}
                <div className="flex items-center justify-between">
                  <div 
                    onClick={() => setIsWebsXxOpen(true)}
                    className="cursor-pointer group flex items-center gap-2"
                  >
                    <span className="font-serif italic font-extrabold text-2xl text-cyan-300/80 group-hover:text-cyan-200 tracking-wider transition">
                      studio websXx
                    </span>
                    <span className="text-[10px] text-amber-300 bg-amber-500/15 border border-amber-500/30 px-2 py-0.5 rounded-full font-mono">
                      SXc Studio
                    </span>
                  </div>
                  <button
                    onClick={() => setIsWebsXxOpen(true)}
                    className="text-xs text-cyan-400 hover:text-cyan-300 flex items-center gap-1 font-mono transition"
                  >
                    <span>Explorar herramientas websXx</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Creador Privado Box (From Screenshot) */}
                <div className="bg-[#071124]/90 border border-cyan-500/40 rounded-3xl p-5 shadow-2xl space-y-4 backdrop-blur">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-bold text-base text-white flex items-center gap-2">
                        <Sparkles className="w-4 h-4 text-cyan-400" />
                        <span>Creador Privado</span>
                      </h4>
                      <p className="text-xs text-neutral-400">
                        Describe tu búsqueda privada o pregunta de forma segura...
                      </p>
                    </div>
                    <span className="text-[10px] font-mono text-cyan-400/80 bg-cyan-950/60 px-2 py-1 rounded-lg border border-cyan-900">
                      Zero-Trace Sandbox
                    </span>
                  </div>

                  {/* Creator Form */}
                  <form onSubmit={handleCreatorSubmit} className="space-y-3">
                    <div className="flex items-center bg-[#040914] border border-cyan-900/80 focus-within:border-cyan-400 rounded-2xl px-4 py-2.5 gap-2 transition">
                      <input
                        type="text"
                        value={creatorInput}
                        onChange={(e) => setCreatorInput(e.target.value)}
                        placeholder="Haz tu consulta privada, sin registros..."
                        className="flex-1 bg-transparent text-xs text-white placeholder-neutral-500 focus:outline-none font-mono"
                      />

                      {/* Mic button */}
                      <button
                        type="button"
                        onClick={() => {
                          const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
                          if (!SpeechRecognition) {
                            alert('Dictado por voz no compatible en este navegador.');
                            return;
                          }
                          const rec = new SpeechRecognition();
                          rec.lang = 'es-ES';
                          rec.onresult = (evt: any) => {
                            setCreatorInput(evt.results[0][0].transcript);
                          };
                          rec.start();
                        }}
                        className="p-1.5 rounded-lg text-neutral-400 hover:text-cyan-400 hover:bg-cyan-950/50 transition"
                        title="Dictado por voz"
                      >
                        <Mic className="w-4 h-4" />
                      </button>

                      {/* Attachment simulation */}
                      <button
                        type="button"
                        onClick={() => alert('Carga de archivo simulada en entorno de memoria segura.')}
                        className="p-1.5 rounded-lg text-neutral-400 hover:text-cyan-400 hover:bg-cyan-950/50 transition"
                        title="Adjuntar archivo seguro"
                      >
                        <Paperclip className="w-4 h-4" />
                      </button>

                      {/* Security icon */}
                      <div className="p-1.5 text-cyan-400/70" title="Cifrado local activo">
                        <Shield className="w-4 h-4" />
                      </div>

                      {/* Send button */}
                      <button
                        type="submit"
                        disabled={isGenerating || !creatorInput.trim()}
                        className="p-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white shadow disabled:opacity-40 transition"
                        title="Enviar consulta privada"
                      >
                        <Send className={`w-3.5 h-3.5 ${isGenerating ? 'animate-spin' : ''}`} />
                      </button>
                    </div>
                  </form>

                  {/* Creator AI Output if available */}
                  {creatorResult && (
                    <div className="p-4 bg-[#040914] border border-cyan-900/60 rounded-2xl space-y-2 text-xs">
                      <div className="flex items-center justify-between text-cyan-400 font-mono text-[11px]">
                        <span>● Respuesta Generada en Modo Efímero</span>
                        <button
                          onClick={() => setCreatorResult(null)}
                          className="hover:text-rose-400 transition"
                        >
                          Limpiar sin rastro
                        </button>
                      </div>
                      <p className="text-neutral-200 leading-relaxed font-sans">{creatorResult}</p>
                    </div>
                  )}
                </div>
              </div>

              {/* FOOTER STATUS LINE (From Screenshot) */}
              <div className="pt-4 pb-2 border-t border-cyan-950/80 text-center text-[11px] font-mono text-cyan-400/80 space-x-2">
                <span>Estado: <strong className="text-emerald-400">Seguro</strong></span>
                <span>•</span>
                <span>Sesión encriptada</span>
                <span>•</span>
                <span>0 datos guardados</span>
                <span>•</span>
                <span>Modo Privado Activo <strong className="text-amber-300 font-bold">[DEMO CONCEPTUAL]</strong></span>
              </div>

            </div>
          </main>
        </div>

      </div>

      {/* ALL MODALS */}
      <SXCNetModal
        isOpen={isSXCNetOpen}
        onClose={() => setIsSXCNetOpen(false)}
        onNavigate={onNavigate}
      />

      <QuantumCryptoModal
        isOpen={isQuantumOpen}
        onClose={() => setIsQuantumOpen(false)}
      />

      <FingerprintControlModal
        isOpen={isFingerprintOpen}
        onClose={() => setIsFingerprintOpen(false)}
      />

      <StudioWebsXxModal
        isOpen={isWebsXxOpen}
        onClose={() => setIsWebsXxOpen(false)}
        onNavigate={onNavigate}
      />

      <AppsModal
        isOpen={isAppsModalOpen}
        onClose={() => setIsAppsModalOpen(false)}
        onNavigate={onNavigate}
        onOpenSXCNet={() => setIsSXCNetOpen(true)}
        onOpenQuantum={() => setIsQuantumOpen(true)}
        onOpenWebsXx={() => setIsWebsXxOpen(true)}
        onOpenFingerprint={() => setIsFingerprintOpen(true)}
      />

      {/* ORIGINAL IMAGE MODAL VIEW (HD Cover Inspection) */}
      {viewOriginalImageModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-fadeIn">
          <div className="bg-[#050b18] border border-cyan-500/50 rounded-3xl max-w-4xl max-h-[90vh] overflow-hidden flex flex-col shadow-2xl">
            <div className="p-4 border-b border-cyan-950 flex items-center justify-between bg-[#081022]">
              <div className="flex items-center gap-2">
                <Flame className="w-5 h-5 text-orange-400" />
                <h3 className="font-bold text-sm text-white">Portada Original SkanerAI Incógnito (HD)</h3>
                <span className="text-[10px] bg-cyan-500/20 text-cyan-300 px-2 py-0.5 rounded font-mono">1000011920_0_h3xo.jpg</span>
              </div>
              <button
                onClick={() => setViewOriginalImageModal(false)}
                className="p-1.5 text-neutral-400 hover:text-white rounded-lg transition"
              >
                ✕
              </button>
            </div>
            <div className="p-2 overflow-auto flex-1 flex items-center justify-center bg-black/60">
              <img
                src="/assets/aistudio/1000011920_0_h3xo_c1ee428d.jpg"
                alt="SkanerAI Incógnito Portada Original"
                className="max-h-[75vh] w-auto object-contain rounded-xl shadow-2xl"
              />
            </div>
            <div className="p-3 bg-[#081022] border-t border-cyan-950 text-xs text-neutral-400 flex items-center justify-between">
              <span>Imagen principal integrada y visible como portada activa.</span>
              <button
                onClick={() => setViewOriginalImageModal(false)}
                className="px-4 py-1.5 bg-cyan-600 hover:bg-cyan-500 text-white rounded-xl text-xs font-semibold"
              >
                Cerrar Vista HD
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

// Auxiliary Clock Icon for internal cleaner dependency
function ClockIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  );
}
