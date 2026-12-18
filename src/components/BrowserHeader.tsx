import React, { useState } from 'react';
import { 
  ArrowLeft, ArrowRight, RotateCw, Home, Shield, Lock, Star, Sparkles, 
  Plus, X, ChevronDown, Bookmark, History, Download, Settings, 
  LayoutGrid, Share2, Layers, Search, Globe, MoreVertical, EyeOff, BookOpen, Cpu,
  Flame, ArrowUpRight
} from 'lucide-react';
import { Tab, TabGroup } from '../types';

interface BrowserHeaderProps {
  tabs: Tab[];
  activeTabId: string;
  onSelectTab: (id: string) => void;
  onCloseTab: (id: string) => void;
  onNewTab: () => void;
  onNewIncognitoTab: () => void;
  onNavigate: (url: string) => void;
  onBack: () => void;
  onForward: () => void;
  onRefresh: () => void;
  onToggleAISidebar: () => void;
  onOpenPrivacyShield: () => void;
  onOpenSyncHub: () => void;
  onOpenExtensions: () => void;
  onOpenHistory: () => void;
  onOpenDownloads: () => void;
  onOpenSettings: () => void;
  onOpenReaderMode: () => void;
  onOpenAccountModal: () => void;
  onOpenStudio: () => void;
  tabGroups: TabGroup[];
  onAutoGroupTabs: () => void;
  userEmail: string;
}

export function BrowserHeader({
  tabs,
  activeTabId,
  onSelectTab,
  onCloseTab,
  onNewTab,
  onNewIncognitoTab,
  onNavigate,
  onBack,
  onForward,
  onRefresh,
  onToggleAISidebar,
  onOpenPrivacyShield,
  onOpenSyncHub,
  onOpenExtensions,
  onOpenHistory,
  onOpenDownloads,
  onOpenSettings,
  onOpenReaderMode,
  onOpenAccountModal,
  onOpenStudio,
  tabGroups,
  onAutoGroupTabs,
  userEmail
}: BrowserHeaderProps) {
  const activeTab = tabs.find(t => t.id === activeTabId) || tabs[0];
  const [urlInput, setUrlInput] = useState(activeTab?.url || '');
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  React.useEffect(() => {
    if (activeTab) {
      setUrlInput(activeTab.url);
    }
  }, [activeTab?.id, activeTab?.url]);

  const handleUrlSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    let query = urlInput.trim();
    if (!query) return;

    let lower = query.toLowerCase();
    if (lower.startsWith('skaner://')) {
      let route = lower.replace('skaner://', '');
      if (route === 'incognito') {
        onNavigate('skaner://incognito');
      } else if (route === 'google' || route === 'workspace') {
        onNavigate('skaner://google');
      } else if (route === 'search') {
        onNavigate('skaner://search?q=SkanerAI');
      } else if (route === 'newtab') {
        onNavigate('skaner://incognito');
      } else {
        onNavigate(query);
      }
    } else if (lower.startsWith('http://') || lower.startsWith('https://')) {
      onNavigate(query);
    } else if (query.includes('.') && !query.includes(' ')) {
      onNavigate('https://' + query);
    } else {
      onNavigate(`skaner://search?q=${encodeURIComponent(query)}`);
    }
  };

  return (
    <div className="bg-[#030712] border-b border-cyan-950 text-neutral-200 select-none flex flex-col">
      {/* Top Window Control / Tab Bar */}
      <div className="flex items-center px-3 pt-2.5 gap-2 bg-[#050b14]">
        {/* Traffic Light Dots */}
        <div className="flex items-center gap-1.5 mr-2">
          <div className="w-3 h-3 rounded-full bg-rose-500/80 hover:bg-rose-500 cursor-pointer shadow-sm"></div>
          <div className="w-3 h-3 rounded-full bg-amber-500/80 hover:bg-amber-500 cursor-pointer shadow-sm"></div>
          <div className="w-3 h-3 rounded-full bg-cyan-400/80 hover:bg-cyan-400 cursor-pointer shadow-sm"></div>
        </div>

        {/* Tab List */}
        <div className="flex-1 flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5">
          {tabs.map((tab) => {
            const isActive = tab.id === activeTabId;
            const group = tabGroups.find(g => g.id === tab.groupId);
            return (
              <div
                key={tab.id}
                onClick={() => onSelectTab(tab.id)}
                className={`group relative flex items-center gap-2 px-3 py-1.5 rounded-t-xl text-xs font-medium cursor-pointer transition-all max-w-[200px] min-w-[120px] ${
                  isActive
                    ? tab.isIncognito ? 'bg-purple-950/80 text-white shadow-lg border-t-2 border-purple-400' : 'bg-[#0a1222] text-white shadow-lg border-t-2 border-cyan-400'
                    : tab.isIncognito ? 'bg-purple-950/30 text-purple-300 hover:bg-purple-950/60' : 'bg-[#0a1222]/40 text-neutral-400 hover:bg-[#0a1222]/80 hover:text-neutral-200'
                }`}
              >
                {group && (
                  <span
                    className="w-2 h-2 rounded-full shrink-0"
                    style={{ backgroundColor: group.color }}
                    title={`Group: ${group.name}`}
                  />
                )}
                {tab.isIncognito ? (
                  <EyeOff className="w-3.5 h-3.5 text-purple-400 shrink-0" />
                ) : (
                  <Globe className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                )}
                <span className="truncate flex-1">{tab.title || (tab.isIncognito ? 'Incognito Tab' : 'New Tab')}</span>
                {tabs.length > 1 && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onCloseTab(tab.id);
                    }}
                    className="p-0.5 text-neutral-500 hover:text-white hover:bg-neutral-800 rounded-md opacity-0 group-hover:opacity-100 transition"
                  >
                    <X className="w-3 h-3" />
                  </button>
                )}
              </div>
            );
          })}
          
          <button
            onClick={onNewTab}
            className="p-1.5 text-neutral-400 hover:text-white hover:bg-[#0a1222] rounded-lg transition ml-1"
            title="New Tab (Ctrl+T)"
          >
            <Plus className="w-4 h-4" />
          </button>
          
          <button
            onClick={onNewIncognitoTab}
            className="p-1.5 text-purple-400 hover:text-white hover:bg-purple-950/60 rounded-lg transition"
            title="New Incognito Tab"
          >
            <EyeOff className="w-4 h-4" />
          </button>
        </div>

        {/* AI Group Tabs Button */}
        <button
          onClick={onAutoGroupTabs}
          className="flex items-center gap-1.5 px-2.5 py-1 bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/30 text-cyan-300 rounded-lg text-xs font-medium transition shadow-sm"
          title="Auto-organize tabs with AI"
        >
          <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
          <span className="hidden md:inline">Matrix Group</span>
        </button>
      </div>

      {/* Navigation & Omnibox Bar */}
      <div className="flex items-center px-3 py-2 gap-2 bg-[#08101e] border-t border-cyan-950">
        <div className="flex items-center gap-1">
          <button
            onClick={onBack}
            className="p-2 text-neutral-400 hover:text-white hover:bg-[#0a1222] rounded-lg transition disabled:opacity-30"
            title="Back"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <button
            onClick={onForward}
            className="p-2 text-neutral-400 hover:text-white hover:bg-[#0a1222] rounded-lg transition disabled:opacity-30"
            title="Forward"
          >
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            onClick={onRefresh}
            className="p-2 text-neutral-400 hover:text-white hover:bg-[#0a1222] rounded-lg transition"
            title="Reload"
          >
            <RotateCw className="w-4 h-4" />
          </button>
          <button
            onClick={() => onNavigate('skaner://newtab')}
            className="p-2 text-neutral-400 hover:text-white hover:bg-[#0a1222] rounded-lg transition"
            title="Home"
          >
            <Home className="w-4 h-4" />
          </button>
        </div>

        {/* Omnibox / Address Bar */}
        <form onSubmit={handleUrlSubmit} className="flex-1 flex items-center bg-[#050b14] border border-cyan-900/60 focus-within:border-cyan-400 rounded-xl px-3 py-1.5 transition shadow-inner">
          <div className="flex items-center gap-2 mr-2 text-cyan-400">
            <Lock className="w-3.5 h-3.5" />
          </div>
          <input
            type="text"
            value={urlInput}
            onChange={(e) => setUrlInput(e.target.value)}
            className="flex-1 bg-transparent text-xs text-white focus:outline-none placeholder-neutral-500 font-mono"
            placeholder="Search with SkanerSearch or enter URL..."
          />
          <div className="flex items-center gap-1.5 ml-2">
            <button
              type="button"
              onClick={onOpenReaderMode}
              className="p-1 rounded-md text-neutral-400 hover:text-cyan-400 hover:bg-cyan-500/10 transition"
              title="Reader Mode (Distraction-free view)"
            >
              <BookOpen className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setIsBookmarked(!isBookmarked)}
              className={`p-1 rounded-md transition ${isBookmarked ? 'text-amber-400 bg-amber-400/10' : 'text-neutral-500 hover:text-white'}`}
              title="Bookmark this page"
            >
              <Star className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-amber-400' : ''}`} />
            </button>
            <button
              type="button"
              onClick={onOpenPrivacyShield}
              className="flex items-center gap-1 px-2 py-0.5 bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 rounded-md text-[11px] font-medium border border-cyan-500/30 transition"
              title="Privacy Shield Active"
            >
              <Shield className="w-3 h-3" />
              <span className="hidden sm:inline">Protected</span>
            </button>
          </div>
        </form>

        {/* Browser Utilities & AI Toggle */}
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => onNavigate('skaner://incognito')}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r from-amber-600/30 to-orange-600/30 hover:from-amber-600/50 hover:to-orange-600/50 border border-orange-500/50 text-orange-300 rounded-xl text-xs font-semibold shadow-sm transition"
            title="Portada SkanerAI Incógnito"
          >
            <Flame className="w-3.5 h-3.5 text-orange-400" />
            <span className="hidden md:inline">Incógnito</span>
          </button>

          <button
            onClick={onToggleAISidebar}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white rounded-xl text-xs font-semibold shadow-lg shadow-cyan-500/20 transition"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span className="hidden lg:inline">SkanerAI Copilot</span>
          </button>

          <button
            onClick={onOpenStudio}
            className="p-2 text-cyan-400 hover:text-white hover:bg-[#0a1222] rounded-lg transition"
            title="Private Studio & Super Agents (SIMusa)"
          >
            <Cpu className="w-4 h-4" />
          </button>

          <button
            onClick={onOpenSyncHub}
            className="p-2 text-neutral-400 hover:text-white hover:bg-[#0a1222] rounded-lg transition"
            title="E2EE Cloud Sync"
          >
            <Share2 className="w-4 h-4 text-cyan-400" />
          </button>

          <button
            onClick={onOpenSettings}
            className="p-2 text-neutral-400 hover:text-white hover:bg-[#0a1222] rounded-lg transition"
            title="Settings (Chrome-style)"
          >
            <Settings className="w-4 h-4 text-cyan-400" />
          </button>

          {/* User Profile Section */}
          <div className="relative">
            <button
              onClick={() => setShowProfileMenu(!showProfileMenu)}
              className="flex items-center gap-2 p-1 pl-1.5 pr-2.5 bg-[#0a1222] hover:bg-cyan-950/60 border border-cyan-900/60 rounded-xl transition shadow-sm"
              title="User Account & Sync Status"
            >
              <div className="w-6 h-6 rounded-lg bg-gradient-to-tr from-cyan-600 to-blue-600 flex items-center justify-center text-white text-[11px] font-bold shadow-inner">
                HB
              </div>
              <span className="text-xs font-medium text-cyan-300 hidden xl:inline max-w-[120px] truncate">{userEmail}</span>
              <ChevronDown className="w-3 h-3 text-neutral-400" />
            </button>

            {showProfileMenu && (
              <div className="absolute right-0 mt-2 w-64 bg-[#0a1222] border border-cyan-900 rounded-2xl shadow-2xl py-3 px-3 z-50 text-xs space-y-3">
                <div className="flex items-center gap-3 pb-3 border-b border-cyan-950">
                  <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-cyan-600 to-blue-600 flex items-center justify-center text-white text-sm font-bold shadow-md">
                    HB
                  </div>
                  <div className="overflow-hidden">
                    <p className="font-bold text-white truncate">Henry Bojorquez</p>
                    <p className="text-[11px] text-cyan-400 truncate">{userEmail}</p>
                  </div>
                </div>

                <div className="bg-cyan-950/30 border border-cyan-900/40 p-2.5 rounded-xl space-y-1">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-neutral-400">Sync Status:</span>
                    <span className="text-emerald-400 font-semibold flex items-center gap-1">● E2EE Active</span>
                  </div>
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-neutral-400">Cloud Node:</span>
                    <span className="text-cyan-300">Secure Vault US-East</span>
                  </div>
                </div>

                <div className="space-y-1 pt-1">
                  <button
                    onClick={() => { setShowProfileMenu(false); onOpenSyncHub(); }}
                    className="w-full text-left px-3 py-2 hover:bg-cyan-950/60 rounded-xl flex items-center gap-2 text-cyan-300 hover:text-white transition font-medium"
                  >
                    <Share2 className="w-3.5 h-3.5 text-cyan-400" /> Cloud Sync Hub
                  </button>
                  <button
                    onClick={() => { setShowProfileMenu(false); onOpenSettings(); }}
                    className="w-full text-left px-3 py-2 hover:bg-cyan-950/60 rounded-xl flex items-center gap-2 text-neutral-300 hover:text-white transition"
                  >
                    <Settings className="w-3.5 h-3.5 text-neutral-400" /> Browser Settings
                  </button>
                </div>
              </div>
            )}
          </div>

          <button
            onClick={onOpenExtensions}
            className="p-2 text-neutral-400 hover:text-white hover:bg-[#0a1222] rounded-lg transition"
            title="Extensions"
          >
            <LayoutGrid className="w-4 h-4" />
          </button>

          <div className="relative">
            <button
              onClick={() => setShowMenu(!showMenu)}
              className="p-2 text-neutral-400 hover:text-white hover:bg-[#0a1222] rounded-lg transition"
              title="Personaliza y controla Google Chrome"
            >
              <MoreVertical className="w-4 h-4 text-neutral-300" />
            </button>

            {showMenu && (
              <div className="absolute right-0 mt-2 w-64 bg-[#202124] border border-neutral-700/80 rounded-2xl shadow-2xl py-2 z-50 text-xs space-y-0.5 text-neutral-200">
                <button
                  onClick={() => { setShowMenu(false); onOpenSettings(); }}
                  className="w-full text-left px-4 py-2.5 hover:bg-[#323639] flex items-center gap-3 transition font-medium"
                >
                  <Settings className="w-4 h-4 text-neutral-400" /> Configuración
                </button>
                <button
                  onClick={() => { setShowMenu(false); onOpenHistory(); }}
                  className="w-full text-left px-4 py-2.5 hover:bg-[#323639] flex items-center gap-3 transition font-medium"
                >
                  <History className="w-4 h-4 text-neutral-400" /> Historial
                </button>
                <button
                  onClick={() => { setShowMenu(false); onOpenDownloads(); }}
                  className="w-full text-left px-4 py-2.5 hover:bg-[#323639] flex items-center gap-3 transition font-medium"
                >
                  <Download className="w-4 h-4 text-neutral-400" /> Descargas
                </button>
                <div className="border-t border-neutral-700/60 my-1.5"></div>
                <button
                  onClick={() => { setShowMenu(false); onNavigate('skaner://incognito'); }}
                  className="w-full text-left px-4 py-2 hover:bg-[#323639] flex items-center justify-between transition text-orange-300 font-medium"
                >
                  <span className="flex items-center gap-2.5">
                    <Flame className="w-4 h-4 text-orange-400" /> SkanerAI Incógnito
                  </span>
                  <span className="text-[10px] bg-orange-500/20 px-1.5 py-0.5 rounded text-orange-300">Portada</span>
                </button>
                <a
                  href="https://sistemobile.ai.studio/"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setShowMenu(false)}
                  className="w-full text-left px-4 py-2 hover:bg-[#323639] flex items-center justify-between transition text-cyan-300 font-medium"
                >
                  <span className="flex items-center gap-2.5">
                    <Globe className="w-4 h-4 text-cyan-400" /> Sistemobile
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-neutral-400" />
                </a>
                <a
                  href="https://msn-digital.ai.studio/"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setShowMenu(false)}
                  className="w-full text-left px-4 py-2 hover:bg-[#323639] flex items-center justify-between transition text-blue-300 font-medium"
                >
                  <span className="flex items-center gap-2.5">
                    <Globe className="w-4 h-4 text-blue-400" /> MSN Correo Digital
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-neutral-400" />
                </a>
                <a
                  href="https://sistemobile.ai.studio/"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setShowMenu(false)}
                  className="w-full text-left px-4 py-2 hover:bg-[#323639] flex items-center justify-between transition text-purple-300 font-medium"
                >
                  <span className="flex items-center gap-2.5">
                    <Sparkles className="w-4 h-4 text-purple-400" /> Muse de Meta
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-neutral-400" />
                </a>
                <div className="border-t border-neutral-700/60 my-1.5"></div>
                <button
                  onClick={() => { setShowMenu(false); onOpenSyncHub(); }}
                  className="w-full text-left px-4 py-2.5 hover:bg-[#323639] flex items-center gap-3 transition font-medium"
                >
                  <Share2 className="w-4 h-4 text-cyan-400" /> Sincronización
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
