import React, { useState } from 'react';
import { Sparkles, Send, X, Bot, User, Loader2, BookOpen, FileText, Zap } from 'lucide-react';
import { MatrixRain } from './MatrixRain';
import { MarkdownText } from './MarkdownText';

interface AISidebarProps {
  isOpen: boolean;
  onClose: () => void;
  currentUrl: string;
  currentPageTitle: string;
}

interface Message {
  role: 'assistant' | 'user';
  content: string;
}

export function AISidebar({ isOpen, onClose, currentUrl, currentPageTitle }: AISidebarProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: `Hello! I am your SkanerAI Matrix Neural Assistant. I am currently analyzing **"${currentPageTitle}"** (${currentUrl}). How can I assist you with this page or your research today?`
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'chat' | 'summarize' | 'wiki'>('chat');
  const [summary, setSummary] = useState<string | null>(null);
  const [isSummarizing, setIsSummarizing] = useState(false);

  if (!isOpen) return null;

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMsg = input.trim();
    setInput('');
    const newMessages = [...messages, { role: 'user' as const, content: userMsg }];
    setMessages(newMessages);
    setIsLoading(true);

    try {
      const res = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: newMessages,
          pageContext: `${currentPageTitle} (${currentUrl})`
        })
      });
      const data = await res.json();
      setMessages([...newMessages, { role: 'assistant', content: data.reply }]);
    } catch (err) {
      setMessages([...newMessages, { role: 'assistant', content: 'Network error connecting to SkanerAI matrix backend.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleQuickSummarize = async () => {
    setIsSummarizing(true);
    setActiveTab('summarize');
    try {
      const res = await fetch('/api/ai/search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: `Summarize key insights of ${currentPageTitle}` })
      });
      const data = await res.json();
      setSummary(data.summary || 'Summary unavailable.');
    } catch (err) {
      setSummary('Failed to generate summary.');
    } finally {
      setIsSummarizing(false);
    }
  };

  return (
    <div className="w-96 bg-[#050b14] border-l border-cyan-950 flex flex-col h-full text-white shadow-2xl z-40 select-none relative overflow-hidden">
      <MatrixRain />
      
      {/* Header */}
      <div className="p-4 border-b border-cyan-950 flex items-center justify-between bg-[#08101e]/80 backdrop-blur z-10">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-blue-600 to-cyan-400 flex items-center justify-center shadow-lg shadow-cyan-500/25">
            <Sparkles className="w-4 h-4 text-white animate-pulse" />
          </div>
          <div>
            <h3 className="font-semibold text-sm tracking-wide">Matrix Copilot</h3>
            <p className="text-[11px] text-cyan-400 flex items-center gap-1 font-mono">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping"></span>
              Neural Core Online
            </p>
          </div>
        </div>
        <button
          onClick={onClose}
          className="p-1.5 text-neutral-400 hover:text-white hover:bg-[#0a1222] rounded-lg transition"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Mode Sub-tabs */}
      <div className="grid grid-cols-3 p-2 bg-[#08101e]/50 border-b border-cyan-950 text-xs font-medium z-10">
        <button
          onClick={() => setActiveTab('chat')}
          className={`py-1.5 rounded-md flex items-center justify-center gap-1.5 transition ${
            activeTab === 'chat' ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow' : 'text-neutral-400 hover:text-white'
          }`}
        >
          <Bot className="w-3.5 h-3.5" />
          Chat
        </button>
        <button
          onClick={handleQuickSummarize}
          className={`py-1.5 rounded-md flex items-center justify-center gap-1.5 transition ${
            activeTab === 'summarize' ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow' : 'text-neutral-400 hover:text-white'
          }`}
        >
          <FileText className="w-3.5 h-3.5" />
          Summarize
        </button>
        <button
          onClick={() => setActiveTab('wiki')}
          className={`py-1.5 rounded-md flex items-center justify-center gap-1.5 transition ${
            activeTab === 'wiki' ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow' : 'text-neutral-400 hover:text-white'
          }`}
        >
          <BookOpen className="w-3.5 h-3.5" />
          WikiAI
        </button>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 text-sm z-10">
        {activeTab === 'chat' && (
          <div className="space-y-3">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex gap-3 ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {m.role === 'assistant' && (
                  <div className="w-7 h-7 rounded-full bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center shrink-0">
                    <Bot className="w-3.5 h-3.5 text-cyan-400" />
                  </div>
                )}
                <div
                  className={`p-3 rounded-2xl max-w-[82%] text-xs leading-relaxed ${
                    m.role === 'user'
                      ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white rounded-br-xs shadow-md'
                      : 'bg-[#0a1222]/90 text-neutral-200 border border-cyan-900/60 rounded-bl-xs shadow-lg'
                  }`}
                >
                  {m.role === 'assistant' ? <MarkdownText text={m.content} /> : m.content}
                </div>
                {m.role === 'user' && (
                  <div className="w-7 h-7 rounded-full bg-cyan-900/50 flex items-center justify-center shrink-0">
                    <User className="w-3.5 h-3.5 text-cyan-300" />
                  </div>
                )}
              </div>
            ))}
            {isLoading && (
              <div className="flex items-center gap-2 text-cyan-400 text-xs py-2 font-mono">
                <Loader2 className="w-4 h-4 animate-spin text-cyan-400" />
                SkanerAI matrix synthesizing...
              </div>
            )}
          </div>
        )}

        {activeTab === 'summarize' && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-neutral-400 uppercase tracking-wider">Page Summary</span>
              <button
                onClick={handleQuickSummarize}
                className="text-xs text-cyan-400 hover:underline flex items-center gap-1 font-mono"
              >
                <Zap className="w-3 h-3" /> Refresh
              </button>
            </div>
            {isSummarizing ? (
              <div className="flex flex-col items-center justify-center py-12 text-cyan-400 gap-2 font-mono">
                <Loader2 className="w-6 h-6 animate-spin text-cyan-400" />
                <p className="text-xs">Extracting insights with Gemini AI...</p>
              </div>
            ) : (
              <div className="bg-[#0a1222]/80 border border-cyan-900/60 rounded-xl p-4 text-xs leading-relaxed text-neutral-200 space-y-2 shadow-xl">
                <h4 className="font-semibold text-cyan-300">{currentPageTitle}</h4>
                {summary ? (
                  <MarkdownText text={summary} />
                ) : (
                  <p>Click refresh to generate an instant AI summary of this page.</p>
                )}
              </div>
            )}
          </div>
        )}

        {activeTab === 'wiki' && (
          <div className="space-y-3">
            <span className="text-xs font-semibold text-neutral-400 uppercase tracking-wider">WikiAI Knowledge Node</span>
            <div className="bg-[#0a1222]/80 border border-cyan-900/60 rounded-xl p-4 text-xs space-y-3 shadow-xl">
              <div className="flex items-center gap-2 text-cyan-400 font-medium">
                <BookOpen className="w-4 h-4" />
                <span>Autonomous Internet Index</span>
              </div>
              <p className="text-neutral-300 leading-relaxed">
                WikiAI continuously cross-references decentralized knowledge bases with Nova matrix vector search to provide verified encyclopedic articles.
              </p>
              <a
                href={`skaner://wiki/${encodeURIComponent(currentPageTitle)}`}
                className="block text-center bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-medium py-2 rounded-lg transition shadow-md shadow-cyan-500/20"
              >
                Open Full WikiAI Article
              </a>
            </div>
          </div>
        )}
      </div>

      {/* Input Footer */}
      {activeTab === 'chat' && (
        <form onSubmit={handleSend} className="p-3 border-t border-cyan-950 bg-[#08101e]/90 flex items-center gap-2 z-10">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask Matrix AI about this page..."
            className="flex-1 bg-[#050b14] border border-cyan-900/60 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-400 transition font-mono"
          />
          <button
            type="submit"
            disabled={!input.trim() || isLoading}
            className="bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 disabled:opacity-50 text-white p-2 rounded-xl transition shadow"
          >
            <Send className="w-3.5 h-3.5" />
          </button>
        </form>
      )}
    </div>
  );
}
