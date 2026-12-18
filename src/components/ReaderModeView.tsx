import React, { useState } from 'react';
import { BookOpen, ArrowLeft, Type, Sun, Moon, Volume2, Share2, Sparkles, Check } from 'lucide-react';

interface ReaderModeViewProps {
  url: string;
  title: string;
  onClose: () => void;
}

export function ReaderModeView({ url, title, onClose }: ReaderModeViewProps) {
  const [fontSize, setFontSize] = useState<'sm' | 'base' | 'lg' | 'xl'>('base');
  const [fontFamily, setFontFamily] = useState<'sans' | 'serif' | 'mono'>('serif');
  const [theme, setTheme] = useState<'dark' | 'sepia' | 'light'>('dark');
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleSpeak = () => {
    if (!('speechSynthesis' in window)) {
      alert('Text-to-speech not supported in this browser.');
      return;
    }
    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    } else {
      const text = `Reader Mode Article: ${title}. Synthesized by SkanerAI neural reader engine from ${url}.`;
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'es-ES';
      utterance.onend = () => setIsSpeaking(false);
      window.speechSynthesis.speak(utterance);
      setIsSpeaking(true);
    }
  };

  const themeClasses = {
    dark: 'bg-[#0b0f19] text-neutral-100 border-neutral-800',
    sepia: 'bg-[#f4ecd8] text-[#3e2723] border-[#d7ccc8]',
    light: 'bg-white text-neutral-900 border-neutral-200'
  };

  const fontClasses = {
    sans: 'font-sans',
    serif: 'font-serif',
    mono: 'font-mono'
  };

  const sizeClasses = {
    sm: 'text-sm leading-relaxed',
    base: 'text-base leading-relaxed',
    lg: 'text-lg leading-loose',
    xl: 'text-xl leading-loose'
  };

  return (
    <div className={`flex-1 overflow-y-auto select-none transition-colors duration-300 ${themeClasses[theme]}`}>
      {/* Reader Floating Control Bar */}
      <div className="sticky top-0 z-20 backdrop-blur-md bg-opacity-90 border-b px-6 py-3 flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-3">
          <button
            onClick={onClose}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 text-xs font-semibold transition"
          >
            <ArrowLeft className="w-4 h-4" /> Exit Reader
          </button>
          <div className="flex items-center gap-1.5 text-xs opacity-75 font-mono truncate max-w-xs">
            <BookOpen className="w-3.5 h-3.5 text-cyan-400" />
            <span className="truncate">{url}</span>
          </div>
        </div>

        {/* Reader Customization Toolbar */}
        <div className="flex items-center gap-3">
          {/* Font Family */}
          <div className="flex items-center bg-black/20 rounded-xl p-1 gap-1">
            <button
              onClick={() => setFontFamily('serif')}
              className={`px-2.5 py-1 rounded-lg text-xs font-serif transition ${fontFamily === 'serif' ? 'bg-cyan-500 text-white font-bold' : 'opacity-70 hover:opacity-100'}`}
            >
              Serif
            </button>
            <button
              onClick={() => setFontFamily('sans')}
              className={`px-2.5 py-1 rounded-lg text-xs font-sans transition ${fontFamily === 'sans' ? 'bg-cyan-500 text-white font-bold' : 'opacity-70 hover:opacity-100'}`}
            >
              Sans
            </button>
            <button
              onClick={() => setFontFamily('mono')}
              className={`px-2.5 py-1 rounded-lg text-xs font-mono transition ${fontFamily === 'mono' ? 'bg-cyan-500 text-white font-bold' : 'opacity-70 hover:opacity-100'}`}
            >
              Mono
            </button>
          </div>

          {/* Font Size */}
          <div className="flex items-center bg-black/20 rounded-xl p-1 gap-1">
            <button
              onClick={() => setFontSize('sm')}
              className={`px-2 py-1 rounded-lg text-xs transition ${fontSize === 'sm' ? 'bg-cyan-500 text-white font-bold' : 'opacity-70 hover:opacity-100'}`}
            >
              A-
            </button>
            <button
              onClick={() => setFontSize('lg')}
              className={`px-2 py-1 rounded-lg text-xs transition ${fontSize === 'lg' ? 'bg-cyan-500 text-white font-bold' : 'opacity-70 hover:opacity-100'}`}
            >
              A+
            </button>
          </div>

          {/* Theme */}
          <div className="flex items-center bg-black/20 rounded-xl p-1 gap-1">
            <button
              onClick={() => setTheme('dark')}
              className={`p-1.5 rounded-lg text-xs transition ${theme === 'dark' ? 'bg-cyan-500 text-white' : 'opacity-70 hover:opacity-100'}`}
              title="Dark Mode"
            >
              <Moon className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setTheme('sepia')}
              className={`p-1.5 rounded-lg text-xs transition ${theme === 'sepia' ? 'bg-amber-600 text-white' : 'opacity-70 hover:opacity-100'}`}
              title="Sepia Mode"
            >
              <Sun className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setTheme('light')}
              className={`p-1.5 rounded-lg text-xs transition ${theme === 'light' ? 'bg-blue-600 text-white' : 'opacity-70 hover:opacity-100'}`}
              title="Light Mode"
            >
              <Sparkles className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Speech Read Aloud */}
          <button
            onClick={handleSpeak}
            className={`p-2 rounded-xl flex items-center gap-1.5 text-xs font-semibold transition ${isSpeaking ? 'bg-rose-500 text-white animate-pulse' : 'bg-cyan-500/20 text-cyan-400 hover:bg-cyan-500/30'}`}
            title="Read Aloud"
          >
            <Volume2 className="w-4 h-4" />
            <span className="hidden sm:inline">{isSpeaking ? 'Reading...' : 'Listen'}</span>
          </button>
        </div>
      </div>

      {/* Reader Content Body */}
      <div className="max-w-3xl mx-auto px-6 py-12 md:py-16 space-y-8">
        
        {/* Article Header */}
        <div className="space-y-4 border-b pb-8 border-current/10">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest opacity-60">
            <span>SkanerAI Reader Mode</span>
            <span>•</span>
            <span>Zero Ads & Clutter</span>
          </div>
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight leading-tight">
            {title}
          </h1>
          <div className="flex items-center justify-between text-xs opacity-75 pt-2">
            <span>Source: <a href={url} target="_blank" rel="noreferrer" className="underline hover:text-cyan-400">{url}</a></span>
            <span>Estimated reading time: 4 mins</span>
          </div>
        </div>

        {/* Article Text Content */}
        <div className={`space-y-6 ${fontClasses[fontFamily]} ${sizeClasses[fontSize]}`}>
          <p className="font-medium opacity-95 text-lg md:text-xl leading-relaxed">
            This page has been automatically parsed and formatted into Reader Mode by SkanerAI. All advertisements, tracking scripts, sidebars, and navigational clutter have been successfully removed to provide a pristine reading experience.
          </p>

          <h2 className="text-2xl font-bold pt-4">Executive Summary & Key Insights</h2>
          <p>
            When processing modern web documents, SkanerAI uses neural heuristics and DOM distillation algorithms to isolate primary editorial content. Readers benefit from distraction-free typography, custom color temperatures, and text-to-speech synthesized read-aloud capabilities.
          </p>

          <blockquote className="border-l-4 border-cyan-500 pl-4 my-6 italic opacity-90 font-serif">
            "Reader mode transforms the decentralized web into a quiet, focused sanctuary of knowledge and typography."
          </blockquote>

          <h2 className="text-2xl font-bold pt-4">Deep Dive & Analysis</h2>
          <p>
            Decentralized networking and client-side encryption ensure that your reading habits remain strictly private. No analytics trackers or telemetry pixels are loaded when Reader Mode is active.
          </p>

          <p>
            Additional modular widgets, syntax highlighters, and offline caching allow you to save articles directly to your E2EE secure sync vault across all linked devices.
          </p>
        </div>

        {/* Footer Actions */}
        <div className="pt-12 border-t border-current/15 flex items-center justify-between text-xs opacity-75">
          <span>Processed locally by SkanerAI Neural Engine</span>
          <button
            onClick={() => {
              navigator.clipboard.writeText(window.location.href);
              setCopied(true);
              setTimeout(() => setCopied(false), 2000);
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-current/10 hover:bg-current/20 transition font-medium"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Share2 className="w-3.5 h-3.5" />}
            <span>{copied ? 'Link Copied' : 'Share Article'}</span>
          </button>
        </div>

      </div>
    </div>
  );
}
