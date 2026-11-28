import React, { useState } from 'react';
import { X, Cpu, Plus, Code, Globe, Shield, Check } from 'lucide-react';

export default function CustomModuleModal({ isOpen, onClose, onModuleRegistered }) {
  const [formData, setFormData] = useState({
    name: '',
    category: 'Identity',
    version: '1.0.0',
    freeApi: '',
    description: '',
    endpoint: '',
    codeSnippet: ''
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name) return;

    setLoading(true);
    try {
      const resp = await fetch('/api/modules/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await resp.json();
      if (data.success) {
        setSuccess(true);
        onModuleRegistered(data.module);
        setTimeout(() => {
          setSuccess(false);
          onClose();
        }, 1200);
      }
    } catch (err) {
      console.error('Failed to register module:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-xl rounded-2xl bg-zinc-950 border border-white/15 p-6 shadow-2xl backdrop-blur-2xl">
        {/* Top close */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-zinc-400 hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center text-white">
            <Cpu className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white">Dock Custom CSINT / OSINT Module</h3>
            <p className="text-xs text-zinc-400">
              Integrate your custom breach database parsers, threat feeds or scrapers into breach.love.
            </p>
          </div>
        </div>

        {success ? (
          <div className="py-12 flex flex-col items-center justify-center text-center">
            <div className="w-14 h-14 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-4 animate-bounce">
              <Check className="w-8 h-8" />
            </div>
            <h4 className="text-white font-semibold text-lg mb-1">Module Docked Successfully</h4>
            <p className="text-zinc-400 text-xs">Active and integrated into the breach.love pipeline.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-mono text-zinc-400 mb-1">MODULE NAME</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Stealer Logs Parser"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-zinc-600 text-xs font-mono focus:border-white/40 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-zinc-400 mb-1">CATEGORY</label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-900 border border-white/10 text-white text-xs font-mono focus:border-white/40 focus:outline-none"
                >
                  <option value="Identity">Identity & Footprint</option>
                  <option value="Breach DB">Breach & Credentials DB</option>
                  <option value="Network">Network & ASN</option>
                  <option value="Threat Intel">Threat Intel & Malware</option>
                  <option value="Financial">Financial & Crypto</option>
                  <option value="Darkweb">Darkweb & Telegram</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-mono text-zinc-400 mb-1">API SOURCE / ENGINE</label>
                <input
                  type="text"
                  placeholder="e.g. Local Dumps / Dehashed / Public Mirror"
                  value={formData.freeApi}
                  onChange={(e) => setFormData({ ...formData, freeApi: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-zinc-600 text-xs font-mono focus:border-white/40 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-zinc-400 mb-1">VERSION</label>
                <input
                  type="text"
                  placeholder="1.0.0"
                  value={formData.version}
                  onChange={(e) => setFormData({ ...formData, version: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-zinc-600 text-xs font-mono focus:border-white/40 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-mono text-zinc-400 mb-1">DESCRIPTION</label>
              <textarea
                rows={2}
                placeholder="What does this module extract or correlate?"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-white placeholder-zinc-600 text-xs focus:border-white/40 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-mono text-zinc-400 mb-1">
                MODULE SCHEMA / CODE / REPO HOOK (OPTIONAL)
              </label>
              <textarea
                rows={3}
                placeholder="// Paste JS module snippet, API endpoint schema, or bash pipeline"
                value={formData.codeSnippet}
                onChange={(e) => setFormData({ ...formData, codeSnippet: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl bg-black/80 border border-white/10 text-zinc-300 font-mono text-[11px] placeholder-zinc-600 focus:border-white/40 focus:outline-none"
              />
            </div>

            <div className="flex items-center justify-end gap-3 pt-3 border-t border-white/10">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl text-xs text-zinc-400 hover:text-white hover:bg-white/5 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading}
                className="flex items-center gap-2 px-5 py-2 rounded-xl text-xs font-semibold bg-white text-black hover:bg-zinc-200 active:scale-95 transition-all shadow-[0_0_15px_rgba(255,255,255,0.2)]"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>{loading ? 'Docking...' : 'Register Module'}</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
