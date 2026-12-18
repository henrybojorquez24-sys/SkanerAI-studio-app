import React, { useState } from 'react';
import { Shield, Lock, EyeOff, Zap, CheckCircle2, Server, Sliders } from 'lucide-react';

interface PrivacyShieldProps {
  onClose: () => void;
}

export function PrivacyShield({ onClose }: PrivacyShieldProps) {
  const [adBlock, setAdBlock] = useState(true);
  const [trackerBlock, setTrackerBlock] = useState(true);
  const [httpsOnly, setHttpsOnly] = useState(true);
  const [fingerprintShield, setFingerprintShield] = useState(true);
  const [selectedVpnNode, setSelectedVpnNode] = useState('Zurich (Encrypted Node 04)');

  return (
    <div className="flex-1 bg-neutral-950 text-white overflow-y-auto p-6 md:p-12 select-none">
      <div className="max-w-4xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-neutral-800 pb-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-emerald-600 to-teal-600 flex items-center justify-center shadow-lg shadow-emerald-600/30">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400 uppercase tracking-widest">
                <Lock className="w-3.5 h-3.5" />
                <span>Zero-Log Privacy & Security Center</span>
              </div>
              <h1 className="text-2xl font-bold text-white">SkanerAI Privacy Shield</h1>
            </div>
          </div>
          <button
            onClick={onClose}
            className="bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-neutral-300 px-4 py-2 rounded-xl text-xs font-semibold transition"
          >
            Back to Browser
          </button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-neutral-900/60 border border-neutral-800 p-6 rounded-3xl space-y-2 shadow-xl">
            <span className="text-xs text-neutral-400 font-medium">Trackers Blocked Today</span>
            <div className="text-3xl font-extrabold text-emerald-400">142</div>
            <p className="text-[11px] text-neutral-500">Across 18 web browsing sessions</p>
          </div>
          <div className="bg-neutral-900/60 border border-neutral-800 p-6 rounded-3xl space-y-2 shadow-xl">
            <span className="text-xs text-neutral-400 font-medium">Render Speed Boost</span>
            <div className="text-3xl font-extrabold text-indigo-400">3.4x</div>
            <p className="text-[11px] text-neutral-500">AI script optimization active</p>
          </div>
          <div className="bg-neutral-900/60 border border-neutral-800 p-6 rounded-3xl space-y-2 shadow-xl">
            <span className="text-xs text-neutral-400 font-medium">Encryption Standard</span>
            <div className="text-3xl font-extrabold text-teal-400">AES-256</div>
            <p className="text-[11px] text-neutral-500">End-to-End zero-knowledge</p>
          </div>
        </div>

        {/* Shield Toggles */}
        <div className="bg-neutral-900/80 border border-neutral-800 rounded-3xl p-6 md:p-8 space-y-6 shadow-xl">
          <h3 className="font-semibold text-sm text-neutral-300 uppercase tracking-wider">Privacy Guard Controls</h3>

          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-neutral-950/60 rounded-2xl border border-neutral-800/80">
              <div className="space-y-0.5">
                <h4 className="font-semibold text-sm text-white">Advanced Ad & Script Blocker</h4>
                <p className="text-xs text-neutral-400">Block intrusive ads, cryptominers, and tracking scripts</p>
              </div>
              <input
                type="checkbox"
                checked={adBlock}
                onChange={() => setAdBlock(!adBlock)}
                className="w-5 h-5 accent-emerald-500 cursor-pointer"
              />
            </div>

            <div className="flex items-center justify-between p-4 bg-neutral-950/60 rounded-2xl border border-neutral-800/80">
              <div className="space-y-0.5">
                <h4 className="font-semibold text-sm text-white">Cross-Site Tracker Isolation</h4>
                <p className="text-xs text-neutral-400">Prevent third-party cookies from tracking your digital footprint</p>
              </div>
              <input
                type="checkbox"
                checked={trackerBlock}
                onChange={() => setTrackerBlock(!trackerBlock)}
                className="w-5 h-5 accent-emerald-500 cursor-pointer"
              />
            </div>

            <div className="flex items-center justify-between p-4 bg-neutral-950/60 rounded-2xl border border-neutral-800/80">
              <div className="space-y-0.5">
                <h4 className="font-semibold text-sm text-white">HTTPS Enforcer</h4>
                <p className="text-xs text-neutral-400">Automatically upgrade all insecure connections to secure TLS</p>
              </div>
              <input
                type="checkbox"
                checked={httpsOnly}
                onChange={() => setHttpsOnly(!httpsOnly)}
                className="w-5 h-5 accent-emerald-500 cursor-pointer"
              />
            </div>

            <div className="flex items-center justify-between p-4 bg-neutral-950/60 rounded-2xl border border-neutral-800/80">
              <div className="space-y-0.5">
                <h4 className="font-semibold text-sm text-white">Browser Fingerprint Shield</h4>
                <p className="text-xs text-neutral-400">Randomize canvas & hardware signatures to stop browser profiling</p>
              </div>
              <input
                type="checkbox"
                checked={fingerprintShield}
                onChange={() => setFingerprintShield(!fingerprintShield)}
                className="w-5 h-5 accent-emerald-500 cursor-pointer"
              />
            </div>
          </div>
        </div>

        {/* VPN Node Selection */}
        <div className="bg-neutral-900/80 border border-neutral-800 rounded-3xl p-6 md:p-8 space-y-4 shadow-xl">
          <h3 className="font-semibold text-sm text-neutral-300 uppercase tracking-wider flex items-center gap-2">
            <Server className="w-4 h-4 text-emerald-400" />
            <span>SkanerAI Secure Proxy & VPN Tunnel</span>
          </h3>
          <p className="text-xs text-neutral-400">Route your encrypted traffic through high-speed decentralized relay nodes.</p>
          
          <select
            value={selectedVpnNode}
            onChange={(e) => setSelectedVpnNode(e.target.value)}
            className="w-full bg-neutral-950 border border-neutral-800 text-white text-xs rounded-xl p-3 focus:outline-none focus:border-emerald-500"
          >
            <option>Zurich (Encrypted Node 04) - 12ms ping</option>
            <option>Reykjavik (Privacy Node 01) - 24ms ping</option>
            <option>Tokyo (Ultra Speed Node 09) - 45ms ping</option>
            <option>New York (Secure Relay 12) - 18ms ping</option>
          </select>
        </div>

      </div>
    </div>
  );
}
