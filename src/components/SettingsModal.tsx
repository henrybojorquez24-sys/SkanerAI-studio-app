import React, { useState } from 'react';
import { Settings, X, Shield, Globe, Cpu, Palette } from 'lucide-react';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SettingsModal({ isOpen, onClose }: SettingsModalProps) {
  const [defaultSearch, setDefaultSearch] = useState('SkanerSearch AI');
  const [theme, setTheme] = useState('OLED Dark');
  const [aiModel, setAiModel] = useState('Gemini 2.5 Flash');
  const [language, setLanguage] = useState('Español (México)');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 select-none">
      <div className="w-full max-w-2xl bg-neutral-900 border border-neutral-800 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[85vh]">
        <div className="p-6 border-b border-neutral-800 flex items-center justify-between bg-neutral-950/60">
          <div className="flex items-center gap-2.5">
            <Settings className="w-5 h-5 text-indigo-400" />
            <h2 className="font-bold text-lg text-white">SkanerAI Browser Preferences</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-neutral-400 hover:text-white hover:bg-neutral-800 rounded-lg transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6 text-xs">
          
          <div className="space-y-3">
            <h3 className="font-semibold text-neutral-400 uppercase tracking-wider">Search Engine & AI</h3>
            <div className="bg-neutral-950/60 border border-neutral-800/80 p-4 rounded-2xl flex items-center justify-between">
              <div>
                <h4 className="font-semibold text-white">Default Omnibox Search Engine</h4>
                <p className="text-neutral-500">Choose engine for address bar queries</p>
              </div>
              <select
                value={defaultSearch}
                onChange={(e) => setDefaultSearch(e.target.value)}
                className="bg-neutral-900 border border-neutral-800 text-white rounded-xl px-3 py-2 focus:outline-none"
              >
                <option>SkanerSearch AI</option>
                <option>Google Neural</option>
                <option>DuckDuckGo Secure</option>
              </select>
            </div>

            <div className="bg-neutral-950/60 border border-neutral-800/80 p-4 rounded-2xl flex items-center justify-between">
              <div>
                <h4 className="font-semibold text-white">Primary Neural Model</h4>
                <p className="text-neutral-500">Underlying LLM for search and assistant</p>
              </div>
              <select
                value={aiModel}
                onChange={(e) => setAiModel(e.target.value)}
                className="bg-neutral-900 border border-neutral-800 text-white rounded-xl px-3 py-2 focus:outline-none"
              >
                <option>Gemini 2.5 Flash</option>
                <option>Gemini 2.5 Pro</option>
              </select>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="font-semibold text-neutral-400 uppercase tracking-wider">Appearance & Theme</h3>
            <div className="bg-neutral-950/60 border border-neutral-800/80 p-4 rounded-2xl flex items-center justify-between">
              <div>
                <h4 className="font-semibold text-white">Interface Theme</h4>
                <p className="text-neutral-500">Minimalist dark & cyberpunk aesthetics</p>
              </div>
              <select
                value={theme}
                onChange={(e) => setTheme(e.target.value)}
                className="bg-neutral-900 border border-neutral-800 text-white rounded-xl px-3 py-2 focus:outline-none"
              >
                <option>OLED Dark</option>
                <option>Midnight Indigo</option>
                <option>Cyberpunk Glow</option>
              </select>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="font-semibold text-neutral-400 uppercase tracking-wider">Language & Region / Idioma</h3>
            <div className="bg-neutral-950/60 border border-neutral-800/80 p-4 rounded-2xl flex items-center justify-between">
              <div>
                <h4 className="font-semibold text-white">Idioma del Navegador / Browser Language</h4>
                <p className="text-neutral-500">Configuración regional e interfaz de usuario</p>
              </div>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="bg-neutral-900 border border-neutral-800 text-white rounded-xl px-3 py-2 focus:outline-none font-medium"
              >
                <option>Español (México)</option>
                <option>Español (España)</option>
                <option>English (US)</option>
                <option>Português (Brasil)</option>
              </select>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
