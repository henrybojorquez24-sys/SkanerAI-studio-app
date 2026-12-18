import React, { useState } from 'react';
import { Share2, Lock, Smartphone, Laptop, Tablet, CheckCircle2, RefreshCcw, ShieldCheck } from 'lucide-react';

interface SyncHubProps {
  onClose: () => void;
}

export function SyncHub({ onClose }: SyncHubProps) {
  const [passphrase, setPassphrase] = useState('skaner-e2ee-secure-2026-sync-key');
  const [isSynced, setIsSynced] = useState(true);

  const devices = [
    { name: 'MacBook Pro 16" (Desktop)', type: 'laptop', lastActive: 'Active now', current: true },
    { name: 'iPhone 15 Pro (Mobile)', type: 'mobile', lastActive: '2 mins ago', current: false },
    { name: 'iPad Air M2 (Tablet)', type: 'tablet', lastActive: '14 mins ago', current: false },
    { name: 'Windows Studio PC', type: 'laptop', lastActive: 'Yesterday', current: false },
  ];

  return (
    <div className="flex-1 bg-neutral-950 text-white overflow-y-auto p-6 md:p-12 select-none">
      <div className="max-w-4xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-neutral-800 pb-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-purple-600 to-indigo-600 flex items-center justify-center shadow-lg shadow-purple-600/30">
              <Share2 className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-purple-400 uppercase tracking-widest">
                <Lock className="w-3.5 h-3.5" />
                <span>Multiplatform E2EE Cloud Sync</span>
              </div>
              <h1 className="text-2xl font-bold text-white">SkanerAI Sync Hub</h1>
            </div>
          </div>
          <button
            onClick={onClose}
            className="bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-neutral-300 px-4 py-2 rounded-xl text-xs font-semibold transition"
          >
            Back to Browser
          </button>
        </div>

        {/* Sync Status Banner */}
        <div className="bg-gradient-to-br from-purple-950/40 via-indigo-950/40 to-neutral-950 border border-purple-500/30 rounded-3xl p-6 md:p-8 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-xs font-semibold">
              <ShieldCheck className="w-3.5 h-3.5 text-purple-400" />
              <span>Zero-Knowledge Encryption Active</span>
            </div>
            <h2 className="text-xl font-bold text-white">Your data is synced seamlessly across all devices</h2>
            <p className="text-xs text-neutral-400 max-w-xl">
              Tabs, bookmarks, passwords, and browsing history are encrypted locally with your passphrase before touching any cloud node.
            </p>
          </div>
          <button
            onClick={() => setIsSynced(!isSynced)}
            className="bg-purple-600 hover:bg-purple-500 text-white px-5 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-2 shadow-lg shadow-purple-600/30 transition shrink-0"
          >
            <RefreshCcw className="w-4 h-4" />
            <span>Sync Now</span>
          </button>
        </div>

        {/* Connected Devices Grid */}
        <div className="bg-neutral-900/80 border border-neutral-800 rounded-3xl p-6 md:p-8 space-y-6 shadow-xl">
          <h3 className="font-semibold text-sm text-neutral-300 uppercase tracking-wider">Linked Ecosystem Devices</h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {devices.map((dev, idx) => {
              const Icon = dev.type === 'mobile' ? Smartphone : dev.type === 'tablet' ? Tablet : Laptop;
              return (
                <div key={idx} className="bg-neutral-950/60 border border-neutral-800/80 p-4 rounded-2xl flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-purple-600/20 border border-purple-500/30 flex items-center justify-center text-purple-400">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-sm text-white flex items-center gap-2">
                        {dev.name}
                        {dev.current && <span className="text-[10px] bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded-full">This Device</span>}
                      </h4>
                      <p className="text-xs text-neutral-400">{dev.lastActive}</p>
                    </div>
                  </div>
                  <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                </div>
              );
            })}
          </div>
        </div>

        {/* E2EE Passphrase Settings */}
        <div className="bg-neutral-900/80 border border-neutral-800 rounded-3xl p-6 md:p-8 space-y-4 shadow-xl">
          <h3 className="font-semibold text-sm text-neutral-300 uppercase tracking-wider">E2EE Security Passphrase</h3>
          <p className="text-xs text-neutral-400">Your encryption passphrase never leaves your device. Required when setting up a new device.</p>
          <div className="flex items-center gap-3">
            <input
              type="password"
              value={passphrase}
              onChange={(e) => setPassphrase(e.target.value)}
              className="flex-1 bg-neutral-950 border border-neutral-800 text-white text-xs rounded-xl px-4 py-3 focus:outline-none focus:border-purple-500 font-mono"
            />
            <button className="bg-neutral-800 hover:bg-neutral-700 text-white px-4 py-3 rounded-xl text-xs font-semibold transition">
              Update Key
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
