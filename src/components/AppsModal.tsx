import React from 'react';
import { X, Globe, Mail, Sparkles, Network, Lock, Flame, Shield, BookOpen, ExternalLink, ArrowUpRight, Cpu, FileText, Database } from 'lucide-react';

interface AppsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (url: string) => void;
  onOpenSXCNet: () => void;
  onOpenQuantum: () => void;
  onOpenWebsXx: () => void;
  onOpenFingerprint: () => void;
}

export function AppsModal({
  isOpen,
  onClose,
  onNavigate,
  onOpenSXCNet,
  onOpenQuantum,
  onOpenWebsXx,
  onOpenFingerprint,
}: AppsModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="bg-[#070e1c] border border-cyan-500/40 w-full max-w-3xl rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-cyan-950/80 bg-[#0a1426]">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-cyan-600 to-blue-600 flex items-center justify-center shadow-lg shadow-cyan-500/20 text-white">
              <Sparkles className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">+ Mis Apps & Ecosistema SkanerAI</h2>
              <p className="text-xs text-neutral-400">Acceso rápido a herramientas integradas y servicios externos</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-neutral-400 hover:text-white hover:bg-neutral-800/80 rounded-xl transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6 overflow-y-auto">
          
          {/* EXTERNAL REAL APPS SECTION */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-semibold text-cyan-400 uppercase tracking-wider font-mono">
                Plataformas Externas Conectadas (Enlaces Reales)
              </h3>
              <span className="text-[10px] text-emerald-400 font-mono">● Conexión Directa HTTPS</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <a
                href="https://sistemobile.ai.studio/"
                target="_blank"
                rel="noopener noreferrer"
                className="group p-4 bg-[#0a1426] hover:bg-[#0d1a33] border border-cyan-500/40 hover:border-cyan-400 rounded-2xl transition shadow flex items-center justify-between"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-cyan-600 to-blue-600 flex items-center justify-center text-white shadow-md">
                    <Globe className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="font-bold text-sm text-white group-hover:text-cyan-300 transition">Sistemobile</h4>
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-cyan-500/20 text-cyan-300">Real</span>
                    </div>
                    <p className="text-xs text-neutral-400">https://sistemobile.ai.studio/</p>
                  </div>
                </div>
                <ArrowUpRight className="w-5 h-5 text-cyan-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition" />
              </a>

              <a
                href="https://msn-digital.ai.studio/"
                target="_blank"
                rel="noopener noreferrer"
                className="group p-4 bg-[#0a1426] hover:bg-[#0d1a33] border border-blue-500/40 hover:border-blue-400 rounded-2xl transition shadow flex items-center justify-between"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-md">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="font-bold text-sm text-white group-hover:text-blue-300 transition">MSN Correo Digital</h4>
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-blue-500/20 text-blue-300">Real</span>
                    </div>
                    <p className="text-xs text-neutral-400">https://msn-digital.ai.studio/</p>
                  </div>
                </div>
                <ArrowUpRight className="w-5 h-5 text-blue-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition" />
              </a>

              {/* Muse de Meta - Tarjeta Completa y Activa */}
              <div
                className="group p-5 bg-[#0a1426] hover:bg-[#0d1a33] border border-purple-500/40 hover:border-purple-400 rounded-2xl transition shadow-xl flex flex-col justify-between space-y-4 col-span-1 sm:col-span-2 lg:col-span-1"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-purple-600 via-indigo-600 to-pink-600 flex items-center justify-center text-white shadow-md shadow-purple-500/20">
                        <Sparkles className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="font-bold text-sm text-white group-hover:text-purple-300 transition">Muse de Meta</h4>
                          <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-purple-500/20 text-purple-300 border border-purple-500/40">Activo</span>
                        </div>
                        <span className="text-[11px] text-purple-400 font-mono">Asistente de Gadrael</span>
                      </div>
                    </div>
                  </div>

                  <p className="text-xs text-neutral-300 leading-relaxed">
                    Muse es el asistente personal de Gadrael y le ayuda a investigar, organizar, crear y resolver tareas en la web.
                  </p>
                </div>

                <div className="pt-2 border-t border-cyan-950 flex items-center justify-between gap-2">
                  <span className="text-[10px] font-mono text-neutral-400 truncate">
                    https://sistemobile.ai.studio/
                  </span>
                  <a
                    href="https://sistemobile.ai.studio/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-xs font-bold transition shadow-lg flex items-center gap-1.5 shrink-0"
                  >
                    <span>Entrar a Muse de Meta</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* INTEGRATED CORE MODULES */}
          <div className="space-y-3">
            <h3 className="text-xs font-semibold text-cyan-400 uppercase tracking-wider font-mono">
              Módulos y Herramientas del Sistema SkanerAI
            </h3>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              <button
                onClick={() => { onClose(); onNavigate('skaner://google'); }}
                className="p-3.5 bg-[#040914] hover:bg-cyan-950/40 border border-cyan-950 hover:border-cyan-700 rounded-2xl text-left transition space-y-1.5"
              >
                <div className="w-8 h-8 rounded-lg bg-blue-500/20 text-blue-400 flex items-center justify-center">
                  <Globe className="w-4 h-4" />
                </div>
                <div className="font-bold text-xs text-white">Google Hub</div>
                <div className="text-[11px] text-neutral-400">Workspace y Búsqueda</div>
              </button>

              <button
                onClick={() => { onClose(); onOpenSXCNet(); }}
                className="p-3.5 bg-[#040914] hover:bg-cyan-950/40 border border-cyan-950 hover:border-cyan-700 rounded-2xl text-left transition space-y-1.5"
              >
                <div className="w-8 h-8 rounded-lg bg-cyan-500/20 text-cyan-400 flex items-center justify-center">
                  <Network className="w-4 h-4" />
                </div>
                <div className="font-bold text-xs text-white flex items-center gap-1">
                  <span>SXC-net</span>
                  <span className="text-[9px] bg-amber-500/20 text-amber-300 px-1 rounded">Demo</span>
                </div>
                <div className="text-[11px] text-neutral-400">Red Malla Privada</div>
              </button>

              <button
                onClick={() => { onClose(); onOpenQuantum(); }}
                className="p-3.5 bg-[#040914] hover:bg-cyan-950/40 border border-cyan-950 hover:border-cyan-700 rounded-2xl text-left transition space-y-1.5"
              >
                <div className="w-8 h-8 rounded-lg bg-indigo-500/20 text-indigo-400 flex items-center justify-center">
                  <Lock className="w-4 h-4" />
                </div>
                <div className="font-bold text-xs text-white flex items-center gap-1">
                  <span>Cifrado Quantum</span>
                  <span className="text-[9px] bg-amber-500/20 text-amber-300 px-1 rounded">Demo</span>
                </div>
                <div className="text-[11px] text-neutral-400">Protocolo SXc 256-bit</div>
              </button>

              <button
                onClick={() => { onClose(); onOpenFingerprint(); }}
                className="p-3.5 bg-[#040914] hover:bg-cyan-950/40 border border-cyan-950 hover:border-cyan-700 rounded-2xl text-left transition space-y-1.5"
              >
                <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                  <Shield className="w-4 h-4" />
                </div>
                <div className="font-bold text-xs text-white flex items-center gap-1">
                  <span>Huella Digital</span>
                  <span className="text-[9px] bg-amber-500/20 text-amber-300 px-1 rounded">Demo</span>
                </div>
                <div className="text-[11px] text-neutral-400">Anti-Tracking 128</div>
              </button>

              <button
                onClick={() => { onClose(); onOpenWebsXx(); }}
                className="p-3.5 bg-[#040914] hover:bg-cyan-950/40 border border-cyan-950 hover:border-cyan-700 rounded-2xl text-left transition space-y-1.5"
              >
                <div className="w-8 h-8 rounded-lg bg-orange-500/20 text-orange-400 flex items-center justify-center">
                  <Flame className="w-4 h-4" />
                </div>
                <div className="font-bold text-xs text-white">studio websXx</div>
                <div className="text-[11px] text-neutral-400">Taller y Creador</div>
              </button>

              <button
                onClick={() => { onClose(); onNavigate('skaner://studio'); }}
                className="p-3.5 bg-[#040914] hover:bg-cyan-950/40 border border-cyan-950 hover:border-cyan-700 rounded-2xl text-left transition space-y-1.5"
              >
                <div className="w-8 h-8 rounded-lg bg-purple-500/20 text-purple-400 flex items-center justify-center">
                  <Cpu className="w-4 h-4" />
                </div>
                <div className="font-bold text-xs text-white">Super Agentes</div>
                <div className="text-[11px] text-neutral-400">Consola SIMusa</div>
              </button>
            </div>
          </div>

          {/* DEMO Disclaimer Footer inside modal */}
          <div className="p-3.5 bg-neutral-900/60 border border-cyan-950 rounded-2xl text-[11px] text-neutral-400 leading-relaxed font-mono">
            🛡️ Transparencia SkanerAI: Las funciones de red VPN, túnel cuántico y evasión de huella digital están señaladas como <strong className="text-amber-300">DEMO</strong> en la interfaz. No prometen protección real externa sin infraestructura de hardware dedicada.
          </div>

        </div>

        {/* Footer */}
        <div className="p-4 bg-[#0a1426] border-t border-cyan-950/80 flex items-center justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 bg-neutral-800 hover:bg-neutral-700 text-white rounded-xl text-xs font-semibold transition"
          >
            Cerrar
          </button>
        </div>

      </div>
    </div>
  );
}
