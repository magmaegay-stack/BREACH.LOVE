import React from 'react';
import { Terminal, Shield, Zap, Lock, Radio } from 'lucide-react';

export default function Navbar({ activeTab, setActiveTab, onOpenAuth }) {
  const navItems = [
    { id: 'search', label: 'Omni Recon' },
    { id: 'tools', label: 'Vector Matrix' },
    { id: 'history', label: 'Dossier Vault' },
    { id: 'sources', label: 'Telemetry & Nodes' },
    { id: 'pricing', label: 'Access Tiers' }
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-black/85 backdrop-blur-xl border-b border-white/[0.08] px-4 sm:px-8 py-3 flex items-center justify-between">
      {/* Brand */}
      <div className="flex items-center gap-8">
        <div
          onClick={() => setActiveTab('search')}
          className="flex items-center gap-2.5 cursor-pointer group select-none"
        >
          <div className="w-7 h-7 rounded-md bg-zinc-900 border border-white/20 flex items-center justify-center text-white text-xs font-mono group-hover:border-white/50 transition-colors shadow-[0_0_15px_rgba(255,255,255,0.1)]">
            <span className="text-[13px] leading-none text-white">♥</span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-base font-bold tracking-tight text-white font-mono">
              breach.love
            </span>
            <span className="text-[9px] font-mono tracking-widest text-zinc-500 uppercase">
              core // passive
            </span>
          </div>
        </div>

        {/* Center Nav tabs with unique modern pill indicators */}
        <nav className="hidden lg:flex items-center gap-1">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`relative px-3 py-1.5 rounded-md text-xs font-mono transition-all duration-150 ${
                  isActive
                    ? 'text-white bg-white/[0.08] border border-white/15 shadow-[0_0_12px_rgba(255,255,255,0.05)]'
                    : 'text-zinc-400 hover:text-zinc-200 hover:bg-white/[0.03] border border-transparent'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Right controls */}
      <div className="flex items-center gap-3 font-mono text-xs">
        <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px]">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
          <span>SENSORS ONLINE</span>
        </div>

        <button
          onClick={onOpenAuth}
          className="text-zinc-400 hover:text-white px-2.5 py-1 transition-colors text-[11px]"
        >
          Operator Login
        </button>

        <button
          onClick={onOpenAuth}
          className="px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-white text-black hover:bg-zinc-200 active:scale-95 transition-all shadow-[0_0_15px_rgba(255,255,255,0.2)]"
        >
          Terminal Access
        </button>
      </div>
    </header>
  );
}
