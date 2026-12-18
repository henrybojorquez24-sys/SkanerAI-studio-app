import React, { useState } from 'react';
import { X, Lock, Key, ShieldCheck, ShieldAlert, Cpu, Sparkles, Copy, Check, RefreshCw } from 'lucide-react';

interface QuantumCryptoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function QuantumCryptoModal({ isOpen, onClose }: QuantumCryptoModalProps) {
  const [plainText, setPlainText] = useState('SkanerAI sesion privada sin rastro 2026');
  const [quantumKey, setQuantumKey] = useState('QK-8F92-SXc-77B1-4A09-LATTICE-v4');
  const [copied, setCopied] = useState(false);
  const [isRotating, setIsRotating] = useState(false);

  if (!isOpen) return null;

  const generateNewKey = () => {
    setIsRotating(true);
    setTimeout(() => {
      const randHex = () => Math.random().toString(16).substring(2, 6).toUpperCase();
      setQuantumKey(`QK-${randHex()}-SXc-${randHex()}-${randHex()}-LATTICE-v4`);
      setIsRotating(false);
    }, 400);
  };

  const getSimulatedCipher = (str: string) => {
    try {
      return btoa(str).split('').reverse().join('') + '.SXc_Q256';
    } catch {
      return 'U1hjLVF1YW50dW0uU1hjX1EyNTY=';
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(quantumKey);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="bg-[#070e1c] border border-cyan-500/40 w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-cyan-950/80 bg-[#0a1426]">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/20 text-white">
              <Lock className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold text-white">Cifrado Quantum-AI • Protocolo SXc</h2>
                <span className="px-2 py-0.5 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-300 text-[10px] font-bold tracking-wider">
                  MODO DEMO
                </span>
              </div>
              <p className="text-xs text-neutral-400">Algoritmo resistente a computación cuántica (Simulación Demo)</p>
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
            <p className="font-semibold text-amber-300">Aviso Criptográfico (DEMO):</p>
            <p className="text-amber-200/90 leading-relaxed text-[11px]">
              El <strong>Cifrado Quantum-AI</strong> opera en modo <strong>DEMO conceptual simulado</strong>. No se debe prometer protección de grado militar cuántico real ni distribución de clave cuántica (QKD) por hardware. El cifrado real del navegador utiliza HTTPS/TLS estándar proporcionado por la infraestructura web.
            </p>
          </div>
        </div>

        {/* Body */}
        <div className="p-6 space-y-6 overflow-y-auto">
          {/* Key info */}
          <div className="bg-[#040914] border border-cyan-900/60 p-4 rounded-2xl space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs text-cyan-400 font-mono flex items-center gap-1.5">
                <Key className="w-3.5 h-3.5 text-cyan-400" />
                Clave Cuántica Efímera (Simulada)
              </span>
              <button
                onClick={generateNewKey}
                disabled={isRotating}
                className="flex items-center gap-1 text-[11px] text-cyan-400 hover:text-cyan-300 bg-cyan-950/60 px-2.5 py-1 rounded-lg border border-cyan-800 transition"
              >
                <RefreshCw className={`w-3 h-3 ${isRotating ? 'animate-spin' : ''}`} />
                <span>Rotar Clave</span>
              </button>
            </div>
            <div className="flex items-center justify-between gap-2 bg-[#060c18] border border-cyan-950 px-3.5 py-2.5 rounded-xl font-mono text-xs text-white">
              <span className="truncate">{quantumKey}</span>
              <button
                onClick={handleCopy}
                className="p-1 hover:text-cyan-300 text-neutral-400 transition"
                title="Copiar clave"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>
            <div className="flex items-center gap-4 text-[11px] text-neutral-400 font-mono">
              <span>● Estándar: 256-bit AES + Lattice Demo</span>
              <span>● Tiempo de vida: 30 min</span>
            </div>
          </div>

          {/* Interactive Cipher Sandbox */}
          <div className="space-y-3">
            <h3 className="text-xs font-semibold text-cyan-400 uppercase tracking-wider font-mono">
              Laboratorio de Cifrado Interactivo (Demo)
            </h3>
            
            <div className="space-y-2">
              <label className="text-xs text-neutral-300 font-medium">Texto plano / Consulta:</label>
              <input
                type="text"
                value={plainText}
                onChange={(e) => setPlainText(e.target.value)}
                className="w-full bg-[#040914] border border-cyan-900/70 focus:border-cyan-400 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none font-mono"
                placeholder="Escribe un mensaje para cifrar..."
              />
            </div>

            <div className="space-y-2 pt-2">
              <label className="text-xs text-neutral-300 font-medium">Salida cifrada SXc Quantum (Token simulado):</label>
              <div className="bg-[#040914] border border-indigo-900/50 p-3.5 rounded-xl font-mono text-xs text-indigo-300 break-all">
                {getSimulatedCipher(plainText)}
              </div>
            </div>
          </div>

          {/* Protocol specs */}
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="p-3 bg-[#040914] border border-cyan-950 rounded-xl space-y-1">
              <div className="text-neutral-400 font-mono text-[10px]">Protección Post-Cuántica</div>
              <div className="text-white font-semibold">Kyber / Dilithium (Prototipo)</div>
            </div>
            <div className="p-3 bg-[#040914] border border-cyan-950 rounded-xl space-y-1">
              <div className="text-neutral-400 font-mono text-[10px]">Aislamiento en Memoria</div>
              <div className="text-emerald-400 font-semibold">Cero persistencia en disco</div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-[#0a1426] border-t border-cyan-950/80 flex items-center justify-between text-xs text-neutral-400">
          <span>Modo Cifrado: <strong className="text-indigo-300">Activo (Simulado)</strong></span>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gradient-to-r from-indigo-600 to-cyan-500 hover:from-indigo-500 hover:to-cyan-400 text-white rounded-xl font-semibold shadow transition"
          >
            Cerrar
          </button>
        </div>

      </div>
    </div>
  );
}
