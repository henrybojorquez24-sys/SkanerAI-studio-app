import React, { useState } from 'react';
import { Cpu, Shield, Sparkles, Bot, Globe, Server, Database, Play, CheckCircle2, Lock, ArrowRight, Activity, Terminal } from 'lucide-react';
import { MatrixRain } from './MatrixRain';

interface StudioPrivatePageProps {
  onNavigate: (url: string) => void;
  userEmail: string;
}

export function StudioPrivatePage({ onNavigate, userEmail }: StudioPrivatePageProps) {
  const [activeTab, setActiveTab] = useState<'agents' | 'cloud' | 'nodes' | 'stats'>('agents');
  const [selectedAgent, setSelectedAgent] = useState('Matrix Copilot (Gemini 4)');
  const [agentStatus, setAgentStatus] = useState<'active' | 'training' | 'standby'>('active');

  const superAgents = [
    { name: 'Matrix Copilot', role: 'Primary Browser Intelligence & Page Assistant', model: 'Gemini 4 Hydrogen', status: 'Online', mail: 'copilot@SIMusa.ai', color: 'from-cyan-600 to-blue-600' },
    { name: 'SkanerSearch AI', role: 'Decentralized Vector Index & Web Synthesizer', model: 'Gemini 4 Neon Core', status: 'Online', mail: 'search@SIMusa.ai', color: 'from-blue-600 to-indigo-600' },
    { name: 'Taller-SIM Dev', role: 'Android & Remote Device Stream Console', model: 'Gemini 4 Carbon', status: 'Standby', mail: 'dev@SIMusa.ai', color: 'from-purple-600 to-indigo-600' },
    { name: '2F/AI Guardian', role: 'Secure Vault & Companion AI Code Verification', model: 'Gemini Decision Core', status: 'Active', mail: 'security@SIMusa.ai', color: 'from-emerald-600 to-cyan-600' }
  ];

  const cloudNodes = [
    { id: 'n1', name: 'sistemobile DC 🔥', status: 'Active (7 Nodes Online)', url: 'skaner://sync', type: 'Data Cloud' },
    { id: 'n2', name: 'SXcaner Company Studio', status: 'Connected & Verified', url: 'skaner://google', type: 'Developer Hub' },
    { id: 'n3', name: 'Aeropuerto de Bots', status: 'Package Plant Active', url: 'skaner://extensions', type: 'Bot Marketplace' },
    { id: 'n4', name: 'Computadora de Acceso 1', status: 'Encrypted Sandbox', url: 'skaner://newtab', type: 'Virtual Workspace' }
  ];

  return (
    <div className="flex-1 bg-[#030712] text-white overflow-y-auto p-6 md:p-10 select-none relative">
      <MatrixRain />

      <div className="max-w-6xl mx-auto space-y-8 relative z-10">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 bg-[#08101e]/80 border border-cyan-900/60 p-6 rounded-3xl shadow-2xl backdrop-blur">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-cyan-600 via-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-xl shadow-cyan-500/20">
              <Cpu className="w-7 h-7 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2 text-xs font-mono text-cyan-400">
                <Shield className="w-3.5 h-3.5 text-cyan-400" />
                <span>SkanerAI Private Studio & Super Agents Console</span>
              </div>
              <h1 className="text-2xl md:text-3xl font-extrabold text-white">Studio Privado SIMusa</h1>
              <p className="text-xs text-neutral-400">Authorized Access: <span className="text-cyan-300 font-mono">{userEmail}</span></p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => onNavigate('skaner://newtab')}
              className="bg-neutral-800 hover:bg-neutral-700 text-white px-4 py-2.5 rounded-xl text-xs font-semibold transition"
            >
              Exit to Browser
            </button>
            <button
              onClick={() => onNavigate('skaner://search?q=Super+Agents+AI')}
              className="bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white px-5 py-2.5 rounded-xl text-xs font-semibold shadow-lg shadow-cyan-500/20 transition flex items-center gap-1.5"
            >
              <Sparkles className="w-4 h-4" />
              <span>Launch AI Search</span>
            </button>
          </div>
        </div>

        {/* Navigation Subtabs */}
        <div className="flex items-center gap-2 border-b border-cyan-950 pb-3 overflow-x-auto no-scrollbar font-mono text-xs">
          <button
            onClick={() => setActiveTab('agents')}
            className={`px-5 py-2.5 rounded-xl flex items-center gap-2 transition ${
              activeTab === 'agents' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-md' : 'text-neutral-400 hover:text-white bg-[#0a1222]/50'
            }`}
          >
            <Bot className="w-4 h-4 text-cyan-400" /> Super Agentes AI
          </button>
          <button
            onClick={() => setActiveTab('cloud')}
            className={`px-5 py-2.5 rounded-xl flex items-center gap-2 transition ${
              activeTab === 'cloud' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-md' : 'text-neutral-400 hover:text-white bg-[#0a1222]/50'
            }`}
          >
            <Database className="w-4 h-4 text-cyan-400" /> sistemobile DC
          </button>
          <button
            onClick={() => setActiveTab('nodes')}
            className={`px-5 py-2.5 rounded-xl flex items-center gap-2 transition ${
              activeTab === 'nodes' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-md' : 'text-neutral-400 hover:text-white bg-[#0a1222]/50'
            }`}
          >
            <Server className="w-4 h-4 text-cyan-400" /> Computadoras de Acceso
          </button>
          <button
            onClick={() => setActiveTab('stats')}
            className={`px-5 py-2.5 rounded-xl flex items-center gap-2 transition ${
              activeTab === 'stats' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-md' : 'text-neutral-400 hover:text-white bg-[#0a1222]/50'
            }`}
          >
            <Activity className="w-4 h-4 text-cyan-400" /> Estadísticas DEMO (Cloud)
          </button>
        </div>

        {/* TAB 1: SUPER AGENTS */}
        {activeTab === 'agents' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {superAgents.map((agent, idx) => (
                <div key={idx} className="bg-[#0a1222]/95 border border-cyan-900/60 p-6 rounded-3xl space-y-4 shadow-xl backdrop-blur">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`w-12 h-12 rounded-2xl bg-gradient-to-tr ${agent.color} flex items-center justify-center text-white shadow-lg`}>
                        <Bot className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="font-bold text-base text-white">{agent.name}</h3>
                        <p className="text-xs text-cyan-400 font-mono">{agent.mail}</p>
                      </div>
                    </div>
                    <span className="px-3 py-1 bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-semibold rounded-full flex items-center gap-1">
                      ● {agent.status}
                    </span>
                  </div>
                  <p className="text-xs text-neutral-300">{agent.role}</p>
                  <div className="flex items-center justify-between pt-3 border-t border-cyan-950 text-xs font-mono text-neutral-400">
                    <span>Model: {agent.model}</span>
                    <button
                      onClick={() => {
                        setSelectedAgent(agent.name);
                        onNavigate('skaner://newtab');
                      }}
                      className="bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 px-3 py-1.5 rounded-xl transition font-medium"
                    >
                      Deploy Agent
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-gradient-to-r from-blue-950/70 via-cyan-950/70 to-[#0a1222] border border-cyan-500/40 rounded-3xl p-6 shadow-2xl flex items-center justify-between flex-wrap gap-4">
              <div className="space-y-1">
                <div className="text-xs text-cyan-400 font-mono">Autonomous Platoon Management</div>
                <h4 className="font-bold text-lg text-white">Super Agents are linked to SIMusa Cloud</h4>
                <p className="text-xs text-neutral-300">Each agent operates asynchronously across messenger bots and browser neural nodes.</p>
              </div>
              <button
                onClick={() => onNavigate('skaner://search?q=Super+Agents+Platoon')}
                className="bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white px-5 py-2.5 rounded-xl text-xs font-semibold shadow-lg shadow-cyan-500/30 transition flex items-center gap-2"
              >
                <span>Configure Platoon</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* TAB 2: CLOUD (SISTEMOBILE DC) */}
        {activeTab === 'cloud' && (
          <div className="bg-[#0a1222]/90 border border-cyan-900/60 rounded-3xl p-8 space-y-6 shadow-2xl backdrop-blur">
            <div className="flex items-center justify-between border-b border-cyan-950 pb-4">
              <div className="flex items-center gap-3">
                <Database className="w-6 h-6 text-cyan-400" />
                <div>
                  <h3 className="font-bold text-lg text-white">Sistemobile Data Cloud (sistemobile DC 🔥)</h3>
                  <p className="text-xs text-cyan-400 font-mono">Secure decentralized storage & daily performance summaries</p>
                </div>
              </div>
              <span className="px-3 py-1 bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 text-xs font-mono rounded-xl">
                Active Vault US-East
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-[#050b14] border border-cyan-950 p-5 rounded-2xl space-y-2">
                <div className="text-xs text-neutral-400 font-mono">Total Database Nodes</div>
                <div className="text-2xl font-bold text-white">7 Active / 1 Pending</div>
                <p className="text-[11px] text-emerald-400">● Zero packet loss</p>
              </div>
              <div className="bg-[#050b14] border border-cyan-950 p-5 rounded-2xl space-y-2">
                <div className="text-xs text-neutral-400 font-mono">Daily Cloud Summary</div>
                <div className="text-2xl font-bold text-white">Synced 1x / Day</div>
                <p className="text-[11px] text-cyan-400">Optimized against saturation</p>
              </div>
              <div className="bg-[#050b14] border border-cyan-950 p-5 rounded-2xl space-y-2">
                <div className="text-xs text-neutral-400 font-mono">E2EE Security</div>
                <div className="text-2xl font-bold text-white">AES-256 Active</div>
                <p className="text-[11px] text-purple-400">Secure Vault Key OK</p>
              </div>
            </div>

            <div className="pt-4 flex justify-end gap-3">
              <button
                onClick={() => onNavigate('skaner://sync')}
                className="bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 px-4 py-2.5 rounded-xl text-xs font-semibold transition"
              >
                Open Cloud Sync Hub
              </button>
            </div>
          </div>
        )}

        {/* TAB 3: NODES & COMPUTADORAS DE ACCESO */}
        {activeTab === 'nodes' && (
          <div className="space-y-6">
            <h3 className="text-sm font-semibold text-cyan-400 uppercase tracking-wider font-mono">Computadoras de Acceso & Ecosistema Nodes</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {cloudNodes.map((node) => (
                <div key={node.id} className="bg-[#0a1222]/90 border border-cyan-900/60 p-6 rounded-3xl space-y-3 shadow-xl">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Server className="w-5 h-5 text-cyan-400" />
                      <h4 className="font-bold text-white text-base">{node.name}</h4>
                    </div>
                    <span className="text-xs font-mono bg-cyan-500/10 text-cyan-300 border border-cyan-500/20 px-2.5 py-1 rounded-lg">
                      {node.type}
                    </span>
                  </div>
                  <p className="text-xs text-neutral-300">{node.status}</p>
                  <div className="pt-3 border-t border-cyan-950 flex justify-end">
                    <button
                      onClick={() => onNavigate(node.url)}
                      className="bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white px-4 py-2 rounded-xl text-xs font-semibold shadow transition"
                    >
                      Access Node
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: STATS DEMO */}
        {activeTab === 'stats' && (
          <div className="bg-[#0a1222]/90 border border-cyan-900/60 rounded-3xl p-8 space-y-6 shadow-2xl backdrop-blur">
            <div className="flex items-center justify-between border-b border-cyan-950 pb-4">
              <div>
                <span className="px-3 py-1 bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-bold rounded-full">
                  DEMO STATS MODE
                </span>
                <h3 className="font-bold text-lg text-white mt-2">Super Agent Daily Performance Statistics</h3>
              </div>
              <span className="text-xs text-cyan-400 font-mono">Stored in sistemobile DC (1 summary/day)</span>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-[#050b14] border border-cyan-950 p-5 rounded-2xl">
                <div className="text-xs text-neutral-400 font-mono">Views Today</div>
                <div className="text-3xl font-extrabold text-cyan-300 mt-1">48,250</div>
                <div className="text-[11px] text-emerald-400 mt-1">+18.4% vs yesterday</div>
              </div>
              <div className="bg-[#050b14] border border-cyan-950 p-5 rounded-2xl">
                <div className="text-xs text-neutral-400 font-mono">Interactions</div>
                <div className="text-3xl font-extrabold text-blue-300 mt-1">12,490</div>
                <div className="text-[11px] text-emerald-400 mt-1">99.8% success rate</div>
              </div>
              <div className="bg-[#050b14] border border-cyan-950 p-5 rounded-2xl">
                <div className="text-xs text-neutral-400 font-mono">Active Tasks</div>
                <div className="text-3xl font-extrabold text-purple-300 mt-1">1,340</div>
                <div className="text-[11px] text-cyan-400 mt-1">Agents deployed</div>
              </div>
              <div className="bg-[#050b14] border border-cyan-950 p-5 rounded-2xl">
                <div className="text-xs text-neutral-400 font-mono">Subscriptions</div>
                <div className="text-3xl font-extrabold text-emerald-300 mt-1">3,820</div>
                <div className="text-[11px] text-emerald-400 mt-1">VIP Studio Tier</div>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
