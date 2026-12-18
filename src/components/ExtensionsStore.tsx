import React, { useState } from 'react';
import { LayoutGrid, Sparkles, Shield, Zap, Check, Download, BookOpen } from 'lucide-react';

interface ExtensionsStoreProps {
  onClose: () => void;
}

export function ExtensionsStore({ onClose }: ExtensionsStoreProps) {
  const [extensions, setExtensions] = useState([
    { id: '1', name: 'AdBlocker Pro Ultra', desc: 'AI-driven dynamic tracker and ad removal engine.', version: 'v2.4', installed: true, icon: Shield },
    { id: '2', name: 'WikiAI Smart Reader', desc: 'Automatically cross-references any article with WikiAI.', version: 'v1.8', installed: true, icon: BookOpen },
    { id: '3', name: 'Dark Mode Universal', desc: 'Forces OLED pitch-black styling across all websites.', version: 'v3.1', installed: false, icon: Zap },
    { id: '4', name: 'SkanerVPN Relay Node', desc: 'Unlimited zero-log proxy routing in 45 countries.', version: 'v4.0', installed: false, icon: Sparkles },
  ]);

  const toggleInstall = (id: string) => {
    setExtensions(extensions.map(ext => ext.id === id ? { ...ext, installed: !ext.installed } : ext));
  };

  return (
    <div className="flex-1 bg-neutral-950 text-white overflow-y-auto p-6 md:p-12 select-none">
      <div className="max-w-4xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-neutral-800 pb-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-violet-600 to-pink-600 flex items-center justify-center shadow-lg shadow-violet-600/30">
              <LayoutGrid className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-violet-400 uppercase tracking-widest">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Verified SkanerAI Extensions</span>
              </div>
              <h1 className="text-2xl font-bold text-white">Extensions Store</h1>
            </div>
          </div>
          <button
            onClick={onClose}
            className="bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-neutral-300 px-4 py-2 rounded-xl text-xs font-semibold transition"
          >
            Back to Browser
          </button>
        </div>

        {/* Extensions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {extensions.map((ext) => {
            const Icon = ext.icon;
            return (
              <div key={ext.id} className="bg-neutral-900/80 border border-neutral-800 p-6 rounded-3xl flex flex-col justify-between space-y-4 shadow-xl">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-violet-600/20 border border-violet-500/30 flex items-center justify-center text-violet-400 shrink-0">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h3 className="font-bold text-base text-white">{ext.name}</h3>
                      <span className="text-[10px] bg-neutral-800 text-neutral-400 px-2 py-0.5 rounded-md">{ext.version}</span>
                    </div>
                    <p className="text-xs text-neutral-400 leading-relaxed">{ext.desc}</p>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-neutral-800/80">
                  <span className="text-xs text-neutral-500">Verified by SkanerAI Security</span>
                  <button
                    onClick={() => toggleInstall(ext.id)}
                    className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition ${
                      ext.installed
                        ? 'bg-neutral-800 text-neutral-300 hover:bg-neutral-700'
                        : 'bg-violet-600 hover:bg-violet-500 text-white shadow-lg shadow-violet-600/20'
                    }`}
                  >
                    {ext.installed ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span>Installed</span>
                      </>
                    ) : (
                      <>
                        <Download className="w-3.5 h-3.5" />
                        <span>Install</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
}
