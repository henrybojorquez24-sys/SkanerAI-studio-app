import React from 'react';
import { X, Sparkles, ExternalLink, Globe, Layers, ArrowUpRight, Flame, Code2, Palette, ShieldAlert } from 'lucide-react';

interface StudioWebsXxModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate?: (url: string) => void;
}

export function StudioWebsXxModal({ isOpen, onClose, onNavigate }: StudioWebsXxModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="bg-[#070e1c] border border-cyan-500/40 w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header with stylized websXx badge */}
        <div className="flex items-center justify-between p-6 border-b border-cyan-950/80 bg-[#0a1426]">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-amber-500 via-orange-600 to-rose-600 flex items-center justify-center shadow-lg shadow-orange-500/20 text-white">
              <Flame className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold text-white font-mono">studio websXx</h2>
                <span className="px-2 py-0.5 rounded-full bg-cyan-500/20 border border-cyan-500/40 text-cyan-300 text-[10px] font-bold tracking-wider">
                  CREATOR HUB
                </span>
              </div>
              <p className="text-xs text-neutral-400">Plataforma Creativa Web & Ecosistema Digital SXc</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-neutral-400 hover:text-white hover:bg-neutral-800/80 rounded-xl transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Real External Links Showcase (Sistemobile & MSN Correo Digital) */}
        <div className="p-6 space-y-6 overflow-y-auto">
          
          <div className="space-y-3">
            <h3 className="text-xs font-semibold text-cyan-400 uppercase tracking-wider font-mono">
              Enlaces Reales del Ecosistema Conectado
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Sistemobile Link Card */}
              <a
                href="https://sistemobile.ai.studio/"
                target="_blank"
                rel="noopener noreferrer"
                className="group p-5 bg-gradient-to-br from-[#0c162d] to-[#060b17] border border-cyan-500/30 hover:border-cyan-400 rounded-2xl transition shadow-xl space-y-3 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/15 text-cyan-300 border border-cyan-500/30 text-[10px] font-bold">
                      ENLACE REAL
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-cyan-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition" />
                  </div>
                  <h4 className="font-bold text-white text-base mt-2 group-hover:text-cyan-300 transition">
                    Sistemobile
                  </h4>
                  <p className="text-xs text-neutral-300 leading-relaxed mt-1">
                    Plataforma móvil y servicios en la nube para dispositivos conectados.
                  </p>
                </div>
                <div className="text-[11px] font-mono text-cyan-400 pt-2 border-t border-cyan-950">
                  https://sistemobile.ai.studio/
                </div>
              </a>

              {/* MSN Correo Digital Link Card */}
              <a
                href="https://msn-digital.ai.studio/"
                target="_blank"
                rel="noopener noreferrer"
                className="group p-5 bg-gradient-to-br from-[#0c162d] to-[#060b17] border border-blue-500/30 hover:border-blue-400 rounded-2xl transition shadow-xl space-y-3 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-0.5 rounded-full bg-blue-500/15 text-blue-300 border border-blue-500/30 text-[10px] font-bold">
                      ENLACE REAL
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-blue-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition" />
                  </div>
                  <h4 className="font-bold text-white text-base mt-2 group-hover:text-blue-300 transition">
                    MSN Correo Digital
                  </h4>
                  <p className="text-xs text-neutral-300 leading-relaxed mt-1">
                    Servicio de mensajería y correo digital con integración moderna.
                  </p>
                </div>
                <div className="text-[11px] font-mono text-blue-400 pt-2 border-t border-cyan-950">
                  https://msn-digital.ai.studio/
                </div>
              </a>

              {/* Muse de Meta - Tarjeta Completa y Activa */}
              <div
                className="group p-5 bg-gradient-to-br from-[#0c162d] to-[#060b17] border border-purple-500/40 hover:border-purple-400 rounded-2xl transition shadow-xl space-y-3 flex flex-col justify-between col-span-1 sm:col-span-2"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-0.5 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/40 text-[10px] font-bold">
                      ASISTENTE AI ACTIVO
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-purple-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition" />
                  </div>
                  <h4 className="font-bold text-white text-base mt-2 group-hover:text-purple-300 transition">
                    Muse de Meta
                  </h4>
                  <p className="text-xs text-neutral-300 leading-relaxed mt-1">
                    Muse es el asistente personal de Gadrael y le ayuda a investigar, organizar, crear y resolver tareas en la web.
                  </p>
                </div>
                <div className="pt-2 border-t border-cyan-950 flex items-center justify-between gap-3">
                  <span className="text-[11px] font-mono text-neutral-400">
                    https://sistemobile.ai.studio/
                  </span>
                  <a
                    href="https://sistemobile.ai.studio/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-xs font-bold transition shadow flex items-center gap-1.5 shrink-0"
                  >
                    <span>Entrar a Muse de Meta</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Studio websXx Tools & Suite */}
          <div className="space-y-3">
            <h3 className="text-xs font-semibold text-cyan-400 uppercase tracking-wider font-mono">
              Módulos del Taller studio websXx (Prototipo Creativo)
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
              <div className="p-4 bg-[#040914] border border-cyan-950 rounded-2xl space-y-1.5">
                <Code2 className="w-5 h-5 text-cyan-400" />
                <h5 className="font-bold text-white">Generador Web</h5>
                <p className="text-neutral-400 text-[11px]">Plantillas ciber-futuristas para sitios privados y portafolios.</p>
                <span className="inline-block text-[10px] text-amber-300 bg-amber-500/10 px-2 py-0.5 rounded">Demo Suite</span>
              </div>

              <div className="p-4 bg-[#040914] border border-cyan-950 rounded-2xl space-y-1.5">
                <Palette className="w-5 h-5 text-purple-400" />
                <h5 className="font-bold text-white">Diseño Visual SXc</h5>
                <p className="text-neutral-400 text-[11px]">Iconografía de llama SXc, tipografía Matrix y texturas ciber.</p>
                <span className="inline-block text-[10px] text-amber-300 bg-amber-500/10 px-2 py-0.5 rounded">Demo Suite</span>
              </div>

              <div className="p-4 bg-[#040914] border border-cyan-950 rounded-2xl space-y-1.5">
                <Layers className="w-5 h-5 text-emerald-400" />
                <h5 className="font-bold text-white">Publicación Express</h5>
                <p className="text-neutral-400 text-[11px]">Despliegue y vinculación directa a AI Studio.</p>
                <span className="inline-block text-[10px] text-amber-300 bg-amber-500/10 px-2 py-0.5 rounded">Demo Suite</span>
              </div>
            </div>
          </div>

          {/* DEMO Disclaimer */}
          <div className="p-3 bg-amber-950/30 border border-amber-500/30 rounded-2xl text-[11px] text-amber-300/90 leading-relaxed">
            * Nota: Los módulos internos de generación de websXx están en fase de demostración conceptual. Los accesos a <strong>Sistemobile</strong> y <strong>MSN Correo Digital</strong> son URLs reales y funcionales.
          </div>

        </div>

        {/* Footer */}
        <div className="p-4 bg-[#0a1426] border-t border-cyan-950/80 flex items-center justify-between text-xs text-neutral-400">
          <span className="font-mono text-cyan-300">studio websXx © 2026</span>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white rounded-xl font-semibold shadow transition"
          >
            Entendido
          </button>
        </div>

      </div>
    </div>
  );
}
