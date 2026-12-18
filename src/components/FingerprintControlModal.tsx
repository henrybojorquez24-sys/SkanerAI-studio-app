import React, { useState } from 'react';
import { X, Fingerprint, ShieldAlert, CheckCircle2, Sliders, ShieldCheck, RefreshCw, EyeOff, Radio } from 'lucide-react';

interface FingerprintControlModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function FingerprintControlModal({ isOpen, onClose }: FingerprintControlModalProps) {
  const [canvasNoise, setCanvasNoise] = useState(true);
  const [webglSpoof, setWebglSpoof] = useState(true);
  const [audioProtection, setAudioProtection] = useState(true);
  const [trackerCount, setTrackerCount] = useState(128);
  const [simulatedFingerprintId, setSimulatedFingerprintId] = useState('FP-8491-RANDOMIZED');

  if (!isOpen) return null;

  const handleRandomize = () => {
    const rand = Math.floor(1000 + Math.random() * 9000);
    setSimulatedFingerprintId(`FP-${rand}-NOISE-SHIELD`);
    setTrackerCount(prev => prev + 3);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="bg-[#070e1c] border border-cyan-500/40 w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-cyan-950/80 bg-[#0a1426]">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-cyan-600 to-emerald-600 flex items-center justify-center shadow-lg shadow-emerald-500/20 text-white">
              <Fingerprint className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold text-white">Control de Huella Digital • Anti-Tracking</h2>
                <span className="px-2 py-0.5 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-300 text-[10px] font-bold tracking-wider">
                  MODO DEMO
                </span>
              </div>
              <p className="text-xs text-neutral-400">Protección contra perfilado de hardware y trackers publicitarios</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-neutral-400 hover:text-white hover:bg-neutral-800/80 rounded-xl transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* DEMO NOTICE CALLOUT */}
        <div className="mx-6 mt-4 p-3.5 bg-amber-950/40 border border-amber-500/40 rounded-2xl flex items-start gap-3 text-amber-200 text-xs">
          <ShieldAlert className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <p className="font-semibold text-amber-300">Aviso de Privacidad (DEMO):</p>
            <p className="text-amber-200/90 leading-relaxed text-[11px]">
              Los valores y contadores de bloqueo de huella digital son una <strong>simulación interactiva DEMO</strong>. La protección contra fingerprinting real requiere soporte a nivel de binario del navegador (Chromium/Gecko/Tor engine) para evitar la extracción de parámetros de GPU, fuentes locales y APIs de audio.
            </p>
          </div>
        </div>

        {/* Body */}
        <div className="p-6 space-y-6 overflow-y-auto">
          {/* Tracker stats banner */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            <div className="bg-[#040914] border border-cyan-900/60 p-4 rounded-2xl text-center">
              <span className="text-[11px] text-neutral-400">Rastreadores Bloqueados</span>
              <div className="text-2xl font-bold text-emerald-400 mt-1 font-mono">{trackerCount}</div>
              <span className="text-[10px] text-neutral-500">Muestreo simulado</span>
            </div>
            <div className="bg-[#040914] border border-cyan-900/60 p-4 rounded-2xl text-center">
              <span className="text-[11px] text-neutral-400">Firma Hardware</span>
              <div className="text-xs font-bold text-cyan-300 mt-2 font-mono truncate">{simulatedFingerprintId}</div>
              <span className="text-[10px] text-emerald-400">Aleatorizada (Demo)</span>
            </div>
            <div className="bg-[#040914] border border-cyan-900/60 p-4 rounded-2xl text-center col-span-2 md:col-span-1">
              <span className="text-[11px] text-neutral-400">Nivel de Confidencialidad</span>
              <div className="text-2xl font-bold text-blue-400 mt-1 font-mono">98.4%</div>
              <span className="text-[10px] text-neutral-500">Score de anonimato demo</span>
            </div>
          </div>

          {/* Interactive controls */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-semibold text-cyan-400 uppercase tracking-wider font-mono">
                Controles de Aislamiento de Huella
              </h3>
              <button
                onClick={handleRandomize}
                className="flex items-center gap-1.5 text-xs text-cyan-400 hover:text-cyan-300 bg-cyan-950/60 px-2.5 py-1 rounded-lg border border-cyan-800 transition"
              >
                <RefreshCw className="w-3 h-3" />
                <span>Aleatorizar Huella</span>
              </button>
            </div>

            <div className="space-y-2.5">
              <div className="flex items-center justify-between p-3.5 bg-[#040914] border border-cyan-950 rounded-2xl">
                <div>
                  <h4 className="text-xs font-bold text-white">Inyección de Ruido en HTML5 Canvas</h4>
                  <p className="text-[11px] text-neutral-400">Agrega variaciones infinitesimales a renderizados 2D para impedir identificación única.</p>
                </div>
                <input
                  type="checkbox"
                  checked={canvasNoise}
                  onChange={() => setCanvasNoise(!canvasNoise)}
                  className="w-4 h-4 accent-cyan-400 cursor-pointer"
                />
              </div>

              <div className="flex items-center justify-between p-3.5 bg-[#040914] border border-cyan-950 rounded-2xl">
                <div>
                  <h4 className="text-xs font-bold text-white">Ofuscación de Parámetros WebGL & GPU</h4>
                  <p className="text-[11px] text-neutral-400">Oculta el modelo real de tarjeta gráfica y fabricante ante scripts de tracking.</p>
                </div>
                <input
                  type="checkbox"
                  checked={webglSpoof}
                  onChange={() => setWebglSpoof(!webglSpoof)}
                  className="w-4 h-4 accent-cyan-400 cursor-pointer"
                />
              </div>

              <div className="flex items-center justify-between p-3.5 bg-[#040914] border border-cyan-950 rounded-2xl">
                <div>
                  <h4 className="text-xs font-bold text-white">Bloqueo de Fingerprinting por AudioContext</h4>
                  <p className="text-[11px] text-neutral-400">Mitiga la síntesis de frecuencia de audio utilizada como identificador persistente.</p>
                </div>
                <input
                  type="checkbox"
                  checked={audioProtection}
                  onChange={() => setAudioProtection(!audioProtection)}
                  className="w-4 h-4 accent-cyan-400 cursor-pointer"
                />
              </div>
            </div>
          </div>

        </div>

        {/* Footer */}
        <div className="p-4 bg-[#0a1426] border-t border-cyan-950/80 flex items-center justify-between text-xs text-neutral-400">
          <span>Estado: <strong className="text-emerald-400">Protección Activa (Simulación)</strong></span>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gradient-to-r from-emerald-600 to-cyan-500 hover:from-emerald-500 hover:to-cyan-400 text-white rounded-xl font-semibold shadow transition"
          >
            Guardar y Cerrar
          </button>
        </div>

      </div>
    </div>
  );
}
