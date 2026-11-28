import React from 'react';
import { Radio, Activity, Cpu, ShieldCheck, CheckCircle2, Zap } from 'lucide-react';

export default function SourcesTab({ modulesList }) {
  const sensorNodes = [
    { name: 'Cloudflare Edge (DoH 1.1.1.1)', protocol: 'RFC 8484 DNS JSON', status: 'ONLINE', latency: '11ms' },
    { name: 'Sectigo Certificate Transparency Logs', protocol: 'crt.sh X.509 Append-Only', status: 'ONLINE', latency: '124ms' },
    { name: 'Autonomous System & BGP Matrix', protocol: 'ipwho.is Real-time Route', status: 'ONLINE', latency: '42ms' },
    { name: 'Abuse.ch URLhaus Botnet Stream', protocol: 'Public Threat Intelligence', status: 'ONLINE', latency: '68ms' },
    { name: 'Mojang Skin & UUID Gateway', protocol: 'Official Profile Endpoints', status: 'ONLINE', latency: '54ms' },
    { name: 'Bitcoin Satoshi Mainnet Telemetry', protocol: 'Blockchain.info Ledger', status: 'ONLINE', latency: '98ms' }
  ];

  return (
    <div className="w-full max-w-4xl mx-auto px-4 pt-16 pb-28 font-mono">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-2 text-[10px] text-zinc-500 uppercase tracking-widest mb-1">
          <Radio className="w-3 h-3 text-emerald-400 animate-pulse" />
          <span>Global Telemetry Matrix</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Telemetry & Nodes
        </h2>
        <p className="text-zinc-500 text-xs mt-1">
          Live monitoring of all zero-auth sensors, external mirrors, and custom user plugins.
        </p>
      </div>

      {/* Main KPI Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        <div className="p-4 rounded-xl bg-zinc-950 border border-white/10">
          <span className="text-[10px] text-zinc-500 uppercase block mb-1">Passivity Index</span>
          <span className="text-2xl font-bold text-white">100%</span>
          <span className="text-[9px] text-emerald-400 block mt-1">Zero Origin Packets</span>
        </div>
        <div className="p-4 rounded-xl bg-zinc-950 border border-white/10">
          <span className="text-[10px] text-zinc-500 uppercase block mb-1">Active Protocols</span>
          <span className="text-2xl font-bold text-white">14+</span>
          <span className="text-[9px] text-zinc-400 block mt-1">DoH, CT, BGP, EVM</span>
        </div>
        <div className="p-4 rounded-xl bg-zinc-950 border border-white/10">
          <span className="text-[10px] text-zinc-500 uppercase block mb-1">Docked Modules</span>
          <span className="text-2xl font-bold text-white">{modulesList?.length || 9}</span>
          <span className="text-[9px] text-zinc-400 block mt-1">User & Core Plugins</span>
        </div>
        <div className="p-4 rounded-xl bg-zinc-950 border border-white/10">
          <span className="text-[10px] text-zinc-500 uppercase block mb-1">Avg Latency</span>
          <span className="text-2xl font-bold text-white">48ms</span>
          <span className="text-[9px] text-emerald-400 block mt-1">Low-Overhead Cache</span>
        </div>
      </div>

      {/* Sensor Node Health */}
      <div className="p-5 rounded-2xl bg-zinc-950 border border-white/10 mb-6">
        <div className="flex items-center justify-between pb-3 mb-4 border-b border-white/5">
          <span className="text-xs font-bold text-white uppercase">Decentralized Sensor Nodes</span>
          <span className="text-[10px] text-zinc-500">6/6 OPERATIONAL</span>
        </div>

        <div className="space-y-2">
          {sensorNodes.map((n, idx) => (
            <div
              key={idx}
              className="p-3 rounded-lg bg-black border border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
            >
              <div>
                <span className="text-white font-semibold block">{n.name}</span>
                <span className="text-[10px] text-zinc-500">{n.protocol}</span>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-zinc-400 text-[11px]">{n.latency}</span>
                <span className="px-2 py-0.5 rounded text-[9px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  {n.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
