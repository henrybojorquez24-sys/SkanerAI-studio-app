import React, { useState } from 'react';
import { X, Network, ShieldAlert, Wifi, Globe, CheckCircle2, RefreshCw, Server, ArrowUpRight, Lock } from 'lucide-react';

interface SXCNetModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate?: (url: string) => void;
}

export function SXCNetModal({ isOpen, onClose, onNavigate }: SXCNetModalProps) {
  const [activeNode, setActiveNode] = useState('Zurich Encrypted Relay');
  const [isSimulatingPing, setIsSimulatingPing] = useState(false);
  const [pingLatency, setPingLatency] = useState(14);
  const [meshConnected, setMeshConnected] = useState(true);

  if (!isOpen) return null;

  const handleTestPing = () => {
    setIsSimulatingPing(true);
    setTimeout(() => {
      setPingLatency(Math.floor(Math.random() * 18) + 9);
      setIsSimulatingPing(false);
    }, 600);
  };

  const nodes = [
    { name: 'Zurich Encrypted Relay', ip: '194.230.14.88 (Simulado)', region: 'Suiza', ping: '12ms', status: 'Activo' },
    { name: 'Reykjavik Zero-Log Vault', ip: '185.112.90.12 (Simulado)', region: 'Islandia', ping: '24ms', status: 'Activo' },
    { name: 'Tokyo Neural Transit', ip: '133.242.18.5 (Simulado)', region: 'Japón', ping: '45ms', status: 'Activo' },
    { name: 'Frankfurt Backbone SXc', ip: '141.136.33.21 (Simulado)', region: 'Alemania', ping: '18ms', status: 'Activo' },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="bg-[#070e1c] border border-cyan-500/40 w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-cyan-950/80 bg-[#0a1426]">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-cyan-600 via-blue-600 to-indigo-600 flex items-center justify-center shadow-lg shadow-cyan-500/20 text-white">
              <Network className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold text-white">SXC-net • Red Privada Autónoma</h2>
                <span className="px-2 py-0.5 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-300 text-[10px] font-bold tracking-wider">
                  MODO DEMO
                </span>
              </div>
              <p className="text-xs text-neutral-400">Protocolo SXc-Mesh v2.1 • Red de Tránsito Descentralizada</p>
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
            <p className="font-semibold text-amber-300">Aviso de Transparencia de Red (DEMO):</p>
            <p className="text-amber-200/90 leading-relaxed text-[11px]">
              La red <strong>SXC-net</strong> y sus nodos de enrutamiento mostrados son una <strong>simulación interactiva / prototipo conceptual</strong>. No representan un túnel VPN físico ni garantizan evasión de censura o anonimato externo real en tu conexión a internet hasta que se integre un servidor proxy/VPN de infraestructura real.
            </p>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6 overflow-y-auto">
          {/* Status summary */}
          <div className="grid grid-cols-3 gap-3 text-center">
            <div className="bg-[#040914] border border-cyan-900/60 p-3.5 rounded-2xl">
              <div className="text-[11px] text-neutral-400">Estado del Mesh</div>
              <div className="text-sm font-bold text-emerald-400 mt-1 flex items-center justify-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                {meshConnected ? 'Conectado (Demo)' : 'Pausado'}
              </div>
            </div>
            <div className="bg-[#040914] border border-cyan-900/60 p-3.5 rounded-2xl">
              <div className="text-[11px] text-neutral-400">Latencia estimada</div>
              <div className="text-sm font-mono font-bold text-cyan-300 mt-1">{pingLatency} ms</div>
            </div>
            <div className="bg-[#040914] border border-cyan-900/60 p-3.5 rounded-2xl">
              <div className="text-[11px] text-neutral-400">Cifrado de túnel</div>
              <div className="text-sm font-mono font-bold text-indigo-300 mt-1">SXc-256 (Simulado)</div>
            </div>
          </div>

          {/* Node selector */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-semibold text-cyan-400 uppercase tracking-wider font-mono">
                Nodos de Enrutamiento SXC-net
              </h3>
              <button
                onClick={handleTestPing}
                disabled={isSimulatingPing}
                className="flex items-center gap-1.5 text-xs text-cyan-400 hover:text-cyan-300 bg-cyan-950/40 px-2.5 py-1 rounded-lg border border-cyan-800 transition"
              >
                <RefreshCw className={`w-3 h-3 ${isSimulatingPing ? 'animate-spin' : ''}`} />
                <span>Testear Ping</span>
              </button>
            </div>

            <div className="space-y-2">
              {nodes.map((node) => {
                const isSelected = activeNode === node.name;
                return (
                  <div
                    key={node.name}
                    onClick={() => setActiveNode(node.name)}
                    className={`p-3.5 rounded-2xl border transition cursor-pointer flex items-center justify-between ${
                      isSelected
                        ? 'bg-cyan-950/50 border-cyan-400/80 shadow-md shadow-cyan-900/30'
                        : 'bg-[#040914] border-cyan-950 hover:border-cyan-800'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${isSelected ? 'bg-cyan-500/20 text-cyan-400' : 'bg-neutral-800 text-neutral-400'}`}>
                        <Server className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-white flex items-center gap-2">
                          {node.name}
                          {isSelected && <span className="text-[10px] text-cyan-400 font-mono">● Seleccionado</span>}
                        </div>
                        <div className="text-[11px] text-neutral-400 font-mono">
                          {node.region} · IP: {node.ip}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="text-xs font-mono font-bold text-cyan-300">{node.ping}</span>
                      <div className="text-[10px] text-emerald-400">Verificado Demo</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Quick Ecosystem Links */}
          <div className="pt-2 border-t border-cyan-950/80 flex items-center justify-between flex-wrap gap-3">
            <span className="text-xs text-neutral-400">Ecosistema SXc & SkanerAI</span>
            <div className="flex items-center gap-2">
              <a
                href="https://sistemobile.ai.studio/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-xl bg-cyan-950/60 hover:bg-cyan-900/60 text-cyan-300 border border-cyan-700/60 text-xs font-semibold flex items-center gap-1 transition"
              >
                <span>Sistemobile</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
              <a
                href="https://msn-digital.ai.studio/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-xl bg-blue-950/60 hover:bg-blue-900/60 text-blue-300 border border-blue-700/60 text-xs font-semibold flex items-center gap-1 transition"
              >
                <span>MSN Correo Digital</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
            </div>
          </div>

        </div>

        {/* Footer */}
        <div className="p-4 bg-[#0a1426] border-t border-cyan-950/80 flex items-center justify-between text-xs text-neutral-400">
          <span>Nodo actual: <strong className="text-cyan-300">{activeNode}</strong></span>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white rounded-xl font-semibold shadow transition"
          >
            Aceptar y Continuar
          </button>
        </div>

      </div>
    </div>
  );
}
