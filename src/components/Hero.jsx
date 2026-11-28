import React, { useState } from 'react';
import { Search, ArrowRight, ShieldCheck, Zap, Globe, Sparkles } from 'lucide-react';

export default function Hero({ onSearchSubmit, onOpenTerminal }) {
  const [query, setQuery] = useState('');

  const detectType = (val) => {
    const q = val.trim();
    if (!q) return null;
    if (/^(?:[0-9]{1,3}\.){3}[0-9]{1,3}$/.test(q)) return 'IP_ADDRESS';
    if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(q)) return 'EMAIL';
    if (/^(1|3|bc1)[a-zA-HJ-NP-Z0-9]{25,39}$/.test(q) || /^0x[a-fA-F0-9]{40}$/.test(q)) return 'CRYPTO_LEDGER';
    if (q.includes('.') && !q.includes(' ') && !q.includes('@')) return 'DOMAIN_INFRA';
    if (/^[a-zA-Z0-9_.-]{3,30}$/.test(q)) return 'USERNAME_HANDLE';
    return 'UNIVERSAL_OBSERVABLE';
  };

  const detected = detectType(query);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    onSearchSubmit(query.trim());
  };

  const sampleTargets = [
    { label: 'Cloudflare DNS', val: '1.1.1.1' },
    { label: 'GitHub Root', val: 'github.com' },
    { label: 'Torvalds', val: 'torvalds' },
    { label: 'Genesis BTC', val: '1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa' }
  ];

  return (
    <section className="relative z-10 flex flex-col items-center justify-center min-h-[90vh] px-4 pt-28 pb-16 text-center max-w-4xl mx-auto">
      {/* Release pill badge */}
      <div className="inline-flex items-center gap-2 px-3.5 py-1.5 mb-8 rounded-full border border-white/10 bg-white/5 backdrop-blur-md text-xs text-zinc-300 hover:border-white/20 transition-all cursor-pointer shadow-[0_0_20px_rgba(255,255,255,0.03)]">
        <Sparkles className="w-3.5 h-3.5 text-zinc-200" />
        <span className="font-mono text-[11px] text-zinc-400">breach.love engine</span>
        <span className="w-1 h-1 rounded-full bg-zinc-600"></span>
        <span className="text-zinc-200">100% Free Open OSINT APIs Integrated</span>
      </div>

      {/* Main hero title */}
      <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight text-white mb-6 leading-[1.08]">
        Look up anything.
        <br />
        <span className="text-transparent bg-clip-text bg-gradient-to-b from-white via-zinc-200 to-zinc-500">
          See what links back.
        </span>
      </h1>

      {/* Hero description */}
      <p className="text-zinc-400 text-base sm:text-lg max-w-2xl mb-10 leading-relaxed font-normal">
        One unified search across public certificate transparency, DoH resolvers,
        identity graphs, blockchain ledgers, and open threat streams. Every result tied to its source.
      </p>

      {/* Live Omni-Search Bar */}
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-2xl relative mb-6 group"
      >
        <div className="relative flex items-center w-full p-2 rounded-2xl bg-zinc-950/80 border border-white/15 focus-within:border-white/40 shadow-[0_8px_40px_rgba(0,0,0,0.8)] backdrop-blur-xl transition-all duration-300">
          <div className="pl-3.5 text-zinc-500">
            <Search className="w-5 h-5 text-zinc-400 group-focus-within:text-white transition-colors" />
          </div>

          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Enter IP, domain, username, email, or BTC/ETH address..."
            className="w-full px-3.5 py-3 text-sm sm:text-base bg-transparent text-white placeholder-zinc-500 focus:outline-none font-mono"
          />

          {detected && (
            <div className="hidden sm:flex items-center mr-2 px-2.5 py-1 rounded-md text-[10px] font-mono tracking-wider uppercase bg-white/10 text-zinc-300 border border-white/10">
              {detected.replace('_', ' ')}
            </div>
          )}

          <button
            type="submit"
            className="flex items-center gap-1.5 px-5 py-3 rounded-xl bg-white text-black font-semibold text-xs sm:text-sm hover:bg-zinc-200 active:scale-95 transition-all shadow-[0_0_20px_rgba(255,255,255,0.2)]"
          >
            <span>Scan</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Dynamic target tags */}
        <div className="flex flex-wrap items-center justify-center gap-2 mt-4 text-xs text-zinc-500">
          <span>Quick queries:</span>
          {sampleTargets.map((item, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => {
                setQuery(item.val);
                onSearchSubmit(item.val);
              }}
              className="px-2.5 py-1 rounded-full font-mono text-[11px] bg-white/5 border border-white/10 text-zinc-400 hover:text-white hover:border-white/25 hover:bg-white/10 transition-colors"
            >
              {item.label} ({item.val})
            </button>
          ))}
        </div>
      </form>

      {/* Floating mini stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 w-full max-w-3xl mt-8 pt-8 border-t border-white/5">
        <div className="flex flex-col items-center">
          <span className="text-xl sm:text-2xl font-bold font-mono text-white">8+</span>
          <span className="text-xs text-zinc-500 mt-1">Live Free Core Engines</span>
        </div>
        <div className="flex flex-col items-center">
          <span className="text-xl sm:text-2xl font-bold font-mono text-white">0 ms</span>
          <span className="text-xs text-zinc-500 mt-1">Direct Browser Latency</span>
        </div>
        <div className="flex flex-col items-center">
          <span className="text-xl sm:text-2xl font-bold font-mono text-white">100%</span>
          <span className="text-xs text-zinc-500 mt-1">Passive & Undetected</span>
        </div>
        <div className="flex flex-col items-center">
          <span className="text-xl sm:text-2xl font-bold font-mono text-white">Modular</span>
          <span className="text-xs text-zinc-500 mt-1">Plug-and-Play OSINT</span>
        </div>
      </div>
    </section>
  );
}
