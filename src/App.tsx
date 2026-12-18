import React, { useState, useEffect } from 'react';
import { Tab, TabGroup, HistoryItem, DownloadItem } from './types';
import { BrowserHeader } from './components/BrowserHeader';
import { AISidebar } from './components/AISidebar';
import { NewTabPage } from './components/NewTabPage';
import { SearchPage } from './components/SearchPage';
import { GooglePage } from './components/GooglePage';
import { PrivacyShield } from './components/PrivacyShield';
import { SyncHub } from './components/SyncHub';
import { ExtensionsStore } from './components/ExtensionsStore';
import { HistoryModal } from './components/HistoryModal';
import { DownloadsModal } from './components/DownloadsModal';
import { SettingsModal } from './components/SettingsModal';
import { AccountModal } from './components/AccountModal';
import { ReaderModeView } from './components/ReaderModeView';
import { StudioPrivatePage } from './components/StudioPrivatePage';
import { IncognitoCoverPage } from './components/IncognitoCoverPage';

export default function App() {
  const [userEmail, setUserEmail] = useState<string>('henrybojorquez24@gmail.com');

  const [tabs, setTabs] = useState<Tab[]>([
    {
      id: '1',
      title: 'SkanerAI Incógnito',
      url: 'skaner://incognito',
      isIncognito: true,
      history: ['skaner://incognito'],
      historyIndex: 0
    }
  ]);
  const [activeTabId, setActiveTabId] = useState('1');
  const [tabGroups, setTabGroups] = useState<TabGroup[]>([
    { id: 'g1', name: 'AI Research', color: '#8b5cf6' },
    { id: 'g2', name: 'Google Workspace', color: '#3b82f6' }
  ]);

  // History per user account email
  const [history, setHistory] = useState<HistoryItem[]>(() => {
    try {
      const saved = localStorage.getItem(`skaner_history_${userEmail}`);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      // fallback
    }
    return [
      { id: 'h1', title: 'New Tab', url: 'skaner://newtab', timestamp: 'Just now' }
    ];
  });

  useEffect(() => {
    try {
      localStorage.setItem(`skaner_history_${userEmail}`, JSON.stringify(history));
    } catch (e) {}
  }, [history, userEmail]);

  const [downloads, setDownloads] = useState<DownloadItem[]>([
    { id: 'd1', filename: 'Google_Workspace_Security_Report_2026.pdf', size: '4.2 MB', progress: 100, status: 'completed' },
    { id: 'd2', filename: 'Neural_Engine_Weights_v4.bin', size: '128 MB', progress: 68, status: 'downloading' }
  ]);

  // Modal states
  const [isAISidebarOpen, setIsAISidebarOpen] = useState(false);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [isDownloadsOpen, setIsDownloadsOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);

  const activeTab = tabs.find(t => t.id === activeTabId) || tabs[0];

  // Global keyboard shortcuts manager
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey) {
        if (e.key.toLowerCase() === 't') {
          e.preventDefault();
          if (e.shiftKey) {
            handleNewIncognitoTab();
          } else {
            handleNewTab();
          }
        } else if (e.key.toLowerCase() === 'h') {
          e.preventDefault();
          setIsHistoryOpen(true);
        } else if (e.key.toLowerCase() === 'j') {
          e.preventDefault();
          setIsDownloadsOpen(true);
        } else if (e.key.toLowerCase() === 'w') {
          e.preventDefault();
          handleCloseTab(activeTabId);
        } else if (e.key === ',') {
          e.preventDefault();
          setIsSettingsOpen(true);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [tabs, activeTabId]);

  const handleNewTab = () => {
    const newId = Date.now().toString();
    const newTab: Tab = {
      id: newId,
      title: 'SkanerAI Incógnito',
      url: 'skaner://incognito',
      isIncognito: true,
      history: ['skaner://incognito'],
      historyIndex: 0
    };
    setTabs([...tabs, newTab]);
    setActiveTabId(newId);
  };

  const handleNewIncognitoTab = () => {
    const newId = Date.now().toString();
    const newTab: Tab = {
      id: newId,
      title: 'SkanerAI Incógnito',
      url: 'skaner://incognito',
      isIncognito: true,
      history: ['skaner://incognito'],
      historyIndex: 0
    };
    setTabs([...tabs, newTab]);
    setActiveTabId(newId);
  };

  const handleCloseTab = (id: string) => {
    if (tabs.length === 1) return;
    const newTabs = tabs.filter(t => t.id !== id);
    setTabs(newTabs);
    if (activeTabId === id) {
      setActiveTabId(newTabs[newTabs.length - 1].id);
    }
  };

  const handleNavigate = (url: string) => {
    let title = 'SkanerAI Browser';
    if (url === 'skaner://incognito') title = 'SkanerAI Incógnito • SXc';
    else if (url === 'skaner://newtab') title = activeTab.isIncognito ? 'SkanerAI Incógnito' : 'New Tab';
    else if (url.startsWith('skaner://search')) {
      const q = new URLSearchParams(url.split('?')[1]).get('q') || 'Search';
      title = `${q} - Google / SkanerSearch`;
    } else if (url === 'skaner://google') title = 'Google Hub - ' + userEmail;
    else if (url === 'skaner://privacy') title = 'Privacy Shield';
    else if (url === 'skaner://studio') title = 'Private Studio & Super Agents - ' + userEmail;
    else if (url === 'skaner://sync') title = 'Cloud Sync Hub - ' + userEmail;
    else if (url === 'skaner://extensions') title = 'Extensions Store';
    else if (url.includes('sistemobile.ai.studio')) title = 'Sistemobile';
    else if (url.includes('msn-digital.ai.studio')) title = 'MSN Correo Digital';
    else title = url;

    const updatedTabs = tabs.map(t => {
      if (t.id === activeTabId) {
        const newHistory = t.history.slice(0, t.historyIndex + 1);
        newHistory.push(url);
        return {
          ...t,
          url,
          title,
          history: newHistory,
          historyIndex: newHistory.length - 1
        };
      }
      return t;
    });

    setTabs(updatedTabs);

    // Suppress history logging if incognito
    if (!activeTab.isIncognito) {
      setHistory(prev => [
        { id: Date.now().toString(), title, url, timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) },
        ...prev
      ]);
    }
  };

  const handleBack = () => {
    if (activeTab.historyIndex > 0) {
      const newIdx = activeTab.historyIndex - 1;
      const targetUrl = activeTab.history[newIdx];
      setTabs(tabs.map(t => t.id === activeTabId ? { ...t, url: targetUrl, historyIndex: newIdx } : t));
    }
  };

  const handleForward = () => {
    if (activeTab.historyIndex < activeTab.history.length - 1) {
      const newIdx = activeTab.historyIndex + 1;
      const targetUrl = activeTab.history[newIdx];
      setTabs(tabs.map(t => t.id === activeTabId ? { ...t, url: targetUrl, historyIndex: newIdx } : t));
    }
  };

  const handleRefresh = () => {
    const current = activeTab.url;
    setTabs(tabs.map(t => t.id === activeTabId ? { ...t, url: 'skaner://loading' } : t));
    setTimeout(() => {
      setTabs(tabs.map(t => t.id === activeTabId ? { ...t, url: current } : t));
    }, 300);
  };

  const handleAutoGroupTabs = () => {
    setTabs(tabs.map((t, idx) => ({
      ...t,
      groupId: idx % 2 === 0 ? 'g1' : 'g2'
    })));
  };

  // Renders the correct view for the active tab
  const renderTabContent = () => {
    const url = activeTab.url;

    if (url === 'skaner://incognito') {
      return <IncognitoCoverPage onNavigate={handleNavigate} userEmail={userEmail} />;
    }
    if (url === 'skaner://newtab' || url === 'skaner://loading') {
      if (activeTab.isIncognito) {
        return <IncognitoCoverPage onNavigate={handleNavigate} userEmail={userEmail} />;
      }
      return <NewTabPage onNavigate={handleNavigate} isIncognito={activeTab.isIncognito} />;
    }
    if (url.startsWith('skaner://search')) {
      const query = new URLSearchParams(url.split('?')[1]).get('q') || 'Artificial Intelligence';
      return <SearchPage query={query} onNavigate={handleNavigate} />;
    }
    if (url === 'skaner://google') {
      return <GooglePage onNavigate={handleNavigate} userEmail={userEmail} />;
    }
    if (url === 'skaner://privacy') {
      return <PrivacyShield onClose={() => handleNavigate('skaner://incognito')} />;
    }
    if (url === 'skaner://studio') {
      return <StudioPrivatePage onNavigate={handleNavigate} userEmail={userEmail} />;
    }
    if (url === 'skaner://sync') {
      return <SyncHub onClose={() => handleNavigate('skaner://incognito')} />;
    }
    if (url === 'skaner://extensions') {
      return <ExtensionsStore onClose={() => handleNavigate('skaner://incognito')} />;
    }
    if (url === 'skaner://reader') {
      return <ReaderModeView url={activeTab.history[Math.max(0, activeTab.historyIndex - 1)] || 'https://skaner.ai/article'} title={activeTab.title} onClose={() => handleNavigate('skaner://incognito')} />;
    }

    // Direct Integration for Sistemobile and MSN Correo Digital
    if (url.includes('sistemobile.ai.studio') || url.includes('msn-digital.ai.studio')) {
      const isSistemobile = url.includes('sistemobile.ai.studio');
      const serviceName = isSistemobile ? 'Sistemobile' : 'MSN Correo Digital';
      const serviceDesc = isSistemobile 
        ? 'Ecosistema móvil avanzado, gestión remota y cloud services conectados.'
        : 'Plataforma de mensajería, correo digital y comunicación segura.';

      return (
        <div className="flex-1 bg-[#030814] text-white flex flex-col items-center justify-center p-6 text-center select-none relative">
          <div className="max-w-lg w-full space-y-6 bg-[#071124] border border-cyan-500/40 p-8 rounded-3xl shadow-2xl backdrop-blur">
            <div className={`w-16 h-16 rounded-3xl mx-auto flex items-center justify-center text-white shadow-xl ${isSistemobile ? 'bg-gradient-to-tr from-cyan-600 to-blue-600' : 'bg-gradient-to-tr from-blue-600 to-indigo-600'}`}>
              <span className="text-2xl font-bold">{isSistemobile ? '📱' : '✉️'}</span>
            </div>
            
            <div className="space-y-2">
              <span className="px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 text-xs font-mono font-bold">
                ● Enlace Real Verificado
              </span>
              <h2 className="text-2xl font-extrabold text-white">{serviceName}</h2>
              <p className="text-xs text-neutral-300 leading-relaxed">{serviceDesc}</p>
              <div className="text-xs text-cyan-400 font-mono pt-1">{url}</div>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white rounded-2xl text-xs font-bold transition shadow-lg flex items-center justify-center gap-2"
              >
                <span>Abrir {serviceName} en Nueva Ventana</span>
                <span className="text-sm">↗</span>
              </a>
              <button
                onClick={() => handleNavigate('skaner://incognito')}
                className="px-4 py-3 bg-neutral-800 hover:bg-neutral-700 text-neutral-300 rounded-2xl text-xs font-semibold transition"
              >
                Volver a Incógnito
              </button>
            </div>
          </div>
        </div>
      );
    }

    // External URL or website viewer simulation
    return (
      <div className="flex-1 bg-[#050b14] text-white flex flex-col items-center justify-center p-6 text-center">
        <div className="max-w-md space-y-4 bg-[#0a1222] border border-cyan-900/60 p-8 rounded-3xl shadow-2xl">
          <div className="w-12 h-12 bg-blue-500/20 text-blue-400 border border-blue-500/30 rounded-2xl flex items-center justify-center mx-auto">
            🌐
          </div>
          <h2 className="text-lg font-bold text-white">SkanerAI Encrypted Sandbox</h2>
          <p className="text-xs text-neutral-400">
            Navigating to <span className="text-blue-400 font-mono">{url}</span> through Google-connected SkanerAI proxy network with ad-tracker isolation active.
          </p>
          <div className="pt-2 flex gap-2 justify-center">
            <button
              onClick={() => handleNavigate(`skaner://search?q=${encodeURIComponent(url)}`)}
              className="px-4 py-2 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white rounded-xl text-xs font-semibold transition shadow"
            >
              Search with Google & SkanerAI
            </button>
            <button
              onClick={() => handleNavigate('skaner://incognito')}
              className="px-4 py-2 bg-neutral-800 hover:bg-neutral-700 text-white rounded-xl text-xs font-semibold transition"
            >
              Portada Incógnito
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="flex flex-col h-screen w-screen overflow-hidden bg-neutral-950 font-sans">
      <BrowserHeader
        tabs={tabs}
        activeTabId={activeTabId}
        onSelectTab={setActiveTabId}
        onCloseTab={handleCloseTab}
        onNewTab={handleNewTab}
        onNewIncognitoTab={handleNewIncognitoTab}
        onNavigate={handleNavigate}
        onBack={handleBack}
        onForward={handleForward}
        onRefresh={handleRefresh}
        onToggleAISidebar={() => setIsAISidebarOpen(!isAISidebarOpen)}
        onOpenPrivacyShield={() => handleNavigate('skaner://privacy')}
        onOpenSyncHub={() => handleNavigate('skaner://sync')}
        onOpenExtensions={() => handleNavigate('skaner://extensions')}
        onOpenHistory={() => setIsHistoryOpen(true)}
        onOpenDownloads={() => setIsDownloadsOpen(true)}
        onOpenSettings={() => setIsSettingsOpen(true)}
        onOpenAccountModal={() => setIsAccountOpen(true)}
        onOpenReaderMode={() => handleNavigate('skaner://reader')}
        onOpenStudio={() => handleNavigate('skaner://studio')}
        tabGroups={tabGroups}
        onAutoGroupTabs={handleAutoGroupTabs}
        userEmail={userEmail}
      />

      <div className="flex-1 flex overflow-hidden relative">
        {renderTabContent()}

        <AISidebar
          isOpen={isAISidebarOpen}
          onClose={() => setIsAISidebarOpen(false)}
          currentUrl={activeTab.url}
          currentPageTitle={activeTab.title}
        />
      </div>

      <HistoryModal
        isOpen={isHistoryOpen}
        onClose={() => setIsHistoryOpen(false)}
        history={history}
        onClearHistory={() => setHistory([])}
        onNavigate={handleNavigate}
      />

      <DownloadsModal
        isOpen={isDownloadsOpen}
        onClose={() => setIsDownloadsOpen(false)}
        downloads={downloads}
      />

      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
      />

      <AccountModal
        isOpen={isAccountOpen}
        onClose={() => setIsAccountOpen(false)}
        userEmail={userEmail}
        onUpdateEmail={setUserEmail}
        historyCount={history.length}
      />
    </div>
  );
}
