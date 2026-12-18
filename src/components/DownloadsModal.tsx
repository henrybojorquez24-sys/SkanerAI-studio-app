import React from 'react';
import { Download, X, CheckCircle2, FileText, Loader2 } from 'lucide-react';
import { DownloadItem } from '../types';

interface DownloadsModalProps {
  isOpen: boolean;
  onClose: () => void;
  downloads: DownloadItem[];
}

export function DownloadsModal({ isOpen, onClose, downloads }: DownloadsModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 select-none">
      <div className="w-full max-w-2xl bg-neutral-900 border border-neutral-800 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[80vh]">
        <div className="p-6 border-b border-neutral-800 flex items-center justify-between bg-neutral-950/60">
          <div className="flex items-center gap-2.5">
            <Download className="w-5 h-5 text-emerald-400" />
            <h2 className="font-bold text-lg text-white">Downloads Manager</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-neutral-400 hover:text-white hover:bg-neutral-800 rounded-lg transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-3">
          {downloads.length === 0 ? (
            <div className="text-center py-12 text-neutral-500 text-xs">No active downloads.</div>
          ) : (
            downloads.map((item) => (
              <div key={item.id} className="bg-neutral-950/60 border border-neutral-800/80 p-4 rounded-2xl space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <FileText className="w-4 h-4 text-indigo-400" />
                    <div>
                      <h4 className="font-semibold text-xs text-white">{item.filename}</h4>
                      <p className="text-[10px] text-neutral-500">{item.size}</p>
                    </div>
                  </div>
                  {item.status === 'completed' ? (
                    <span className="flex items-center gap-1 text-[11px] text-emerald-400 font-medium">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Completed
                    </span>
                  ) : (
                    <span className="flex items-center gap-1 text-[11px] text-indigo-400 font-medium">
                      <Loader2 className="w-3.5 h-3.5 animate-spin" /> {item.progress}%
                    </span>
                  )}
                </div>
                {item.status === 'downloading' && (
                  <div className="w-full h-1.5 bg-neutral-800 rounded-full overflow-hidden">
                    <div className="h-full bg-indigo-600 transition-all duration-300" style={{ width: `${item.progress}%` }}></div>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
