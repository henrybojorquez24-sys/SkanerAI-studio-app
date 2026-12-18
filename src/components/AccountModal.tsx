import React, { useState } from 'react';
import { User, Mail, ShieldCheck, CheckCircle2, Lock, X, LogOut, RefreshCw } from 'lucide-react';

interface AccountModalProps {
  isOpen: boolean;
  onClose: () => void;
  userEmail: string;
  onUpdateEmail: (email: string) => void;
  historyCount: number;
}

export function AccountModal({ isOpen, onClose, userEmail, onUpdateEmail, historyCount }: AccountModalProps) {
  const [inputEmail, setInputEmail] = useState(userEmail);
  const [isSignedOut, setIsSignedOut] = useState(false);

  if (!isOpen) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputEmail.trim()) {
      onUpdateEmail(inputEmail.trim());
      setIsSignedOut(false);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 select-none">
      <div className="w-full max-w-md bg-[#0a1222] border border-blue-500/30 rounded-3xl shadow-2xl overflow-hidden flex flex-col p-6 space-y-6">
        
        <div className="flex items-center justify-between border-b border-cyan-950 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-blue-600 to-cyan-500 flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-blue-500/30">
              {inputEmail.charAt(0).toUpperCase()}
            </div>
            <div>
              <h2 className="font-bold text-base text-white">Google Account Sign-In</h2>
              <p className="text-xs text-blue-400 font-mono">Syncs history & browsing data</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1.5 text-neutral-400 hover:text-white hover:bg-neutral-800 rounded-lg transition">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Account Info Banner */}
        <div className="bg-[#050b14] border border-blue-900/60 rounded-2xl p-4 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs text-neutral-400">Account Status</span>
            <span className="inline-flex items-center gap-1 text-xs text-emerald-400 font-semibold bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20 font-mono">
              <CheckCircle2 className="w-3 h-3" /> Signed In
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-xs text-neutral-400">Synced History Items</span>
            <span className="text-xs text-white font-mono font-bold">{historyCount} items</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-xs text-neutral-400">Cloud Encryption</span>
            <span className="text-xs text-cyan-400 font-mono">E2EE Active</span>
          </div>
        </div>

        {/* Form to change email account */}
        <form onSubmit={handleSave} className="space-y-4">
          <div className="space-y-2">
            <label className="text-xs font-semibold text-neutral-300 flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-blue-400" />
              <span>Google Account Email</span>
            </label>
            <input
              type="email"
              value={inputEmail}
              onChange={(e) => setInputEmail(e.target.value)}
              placeholder="e.g. henrybojorquez24@gmail.com"
              className="w-full bg-[#050b14] border border-blue-900/60 text-white text-xs rounded-xl px-4 py-3 focus:outline-none focus:border-blue-400 font-mono"
              required
            />
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="submit"
              className="flex-1 py-3 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white rounded-xl text-xs font-semibold shadow-lg shadow-blue-500/20 transition"
            >
              Update Account Sync
            </button>
            <button
              type="button"
              onClick={() => {
                onUpdateEmail('guest@skaner.ai');
                setInputEmail('guest@skaner.ai');
                onClose();
              }}
              className="px-4 py-3 bg-neutral-800 hover:bg-neutral-700 text-neutral-300 rounded-xl text-xs font-semibold transition"
            >
              Sign Out
            </button>
          </div>
        </form>

        <p className="text-[11px] text-neutral-500 text-center font-mono">
          Your browsing history is securely linked to <span className="text-cyan-400">{inputEmail}</span>. Incognito tabs suppress history recording.
        </p>

      </div>
    </div>
  );
}
