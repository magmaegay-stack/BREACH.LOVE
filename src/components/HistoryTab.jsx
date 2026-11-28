import React from 'react';
import { Shield, Trash2, ArrowUpRight, Search, FileDown, Lock } from 'lucide-react';

export default function HistoryTab({ history, onClearHistory, onSelectItem, onDeleteItem }) {
  const handleExportAll = () => {
    if (history.length === 0) return;
    const blob = new Blob([JSON.stringify(history, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `breachlove-vault-export-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="w-full max-w-4xl mx-auto px-4 pt-16 pb-28 font-mono">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <div className="flex items-center gap-2 text-[10px] text-zinc-500 uppercase tracking-widest mb-1">
            <Lock className="w-3 h-3 text-emerald-400" />
            <span>Encrypted Local Vault</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Dossier Vault
          </h2>
          <p className="text-zinc-500 text-xs mt-1">
            {history.length} cases archived locally in client memory &middot; zero server persistence.
          </p>
        </div>

        {history.length > 0 && (
          <div className="flex items-center gap-2 self-start sm:self-auto">
            <button
              onClick={handleExportAll}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs bg-white/5 hover:bg-white/10 text-zinc-300 hover:text-white border border-white/10 transition-colors"
            >
              <FileDown className="w-3.5 h-3.5" />
              <span>Export Vault</span>
            </button>
            <button
              onClick={onClearHistory}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Purge</span>
            </button>
          </div>
        )}
      </div>

      {/* Content */}
      {history.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-28 text-center select-none border border-white/5 rounded-2xl bg-zinc-950/40">
          <Shield className="w-10 h-10 text-zinc-700 stroke-1 mb-3" />
          <h3 className="text-zinc-500 text-xs uppercase tracking-widest font-semibold">
            VAULT EMPTY &middot; NO PRIOR CASES
          </h3>
          <p className="text-zinc-600 text-[11px] mt-1 max-w-xs">
            Run an investigation in Omni Recon to automatically index findings here.
          </p>
        </div>
      ) : (
        <div className="space-y-2 text-xs">
          {history.map((item, idx) => (
            <div
              key={idx}
              className="p-3.5 rounded-xl bg-zinc-950 border border-white/10 hover:border-white/25 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 transition-all group"
            >
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-[10px] px-2 py-0.5 rounded bg-white/10 text-white font-bold">
                  {item.caseId || `CASE #${idx + 1}`}
                </span>
                <span className="text-[10px] uppercase text-zinc-500">
                  [{item.type}]
                </span>
                <span className="text-white font-bold text-sm">
                  {item.target}
                </span>
                <span className="text-zinc-500 text-[11px]">
                  &bull; {item.resultCount || 0} findings correlated
                </span>
              </div>

              <div className="flex items-center gap-3 self-end sm:self-auto">
                <span className="text-zinc-600 text-[11px]">
                  {new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>

                <button
                  onClick={() => onDeleteItem(idx)}
                  title="Purge dossier"
                  className="p-1.5 rounded-md text-zinc-600 hover:text-red-400 hover:bg-white/5 transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
