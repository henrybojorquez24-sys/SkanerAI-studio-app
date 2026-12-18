import React from 'react';
import { History, X, Trash2, Globe } from 'lucide-react';
import { HistoryItem } from '../types';

interface HistoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  history: HistoryItem[];
  onClearHistory: () => void;
  onNavigate: (url: string) => void;
}

export function HistoryModal({ isOpen, onClose, history, onClearHistory, onNavigate }: HistoryModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 select-none">
      <div className="w-full max-w-2xl bg-neutral-900 border border-neutral-800 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[80vh]">
        <div className="p-6 border-b border-neutral-800 flex items-center justify-between bg-neutral-950/60">
          <div className="flex items-center gap-2.5">
            <History className="w-5 h-5 text-indigo-400" />
            <h2 className="font-bold text-lg text-white">Browsing History</h2>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={onClearHistory}
              className="px-3 py-1.5 bg-rose-600/20 hover:bg-rose-600/30 text-rose-400 border border-rose-500/30 rounded-xl text-xs font-medium transition flex items-center gap-1.5"
            >
              <Trash2 className="w-3.5 h-3.5" />
              Clear History
            </button>
            <button
              onClick={onClose}
              className="p-1.5 text-neutral-400 hover:text-white hover:bg-neutral-800 rounded-lg transition"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-3">
          {history.length === 0 ? (
            <div className="text-center py-12 text-neutral-500 text-xs">No browsing history recorded yet.</div>
          ) : (
            history.map((item) => (
              <div
                key={item.id}
                onClick={() => { onNavigate(item.url); onClose(); }}
                className="group flex items-center justify-between p-3.5 bg-neutral-950/60 hover:bg-neutral-800/80 border border-neutral-800/80 rounded-2xl cursor-pointer transition"
              >
                <div className="flex items-center gap-3 overflow-hidden">
                  <Globe className="w-4 h-4 text-indigo-400 shrink-0" />
                  <div className="overflow-hidden">
                    <h4 className="font-semibold text-xs text-white truncate group-hover:text-indigo-300">{item.title}</h4>
                    <p className="text-[11px] text-neutral-500 truncate">{item.url}</p>
                  </div>
                </div>
                <span className="text-[10px] text-neutral-500 shrink-0">{item.timestamp}</span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
