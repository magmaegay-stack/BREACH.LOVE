import React, { useState, useEffect } from 'react';
import {
  Search, Shield, Terminal, ArrowUpRight, Copy, FileDown,
  RefreshCw, Globe, Server, User, Mail, Database, AlertCircle,
  ExternalLink, Check, Sparkles, SlidersHorizontal, Lock
} from 'lucide-react';

export default function SearchTab({ onSaveToHistory }) {
  const [query, setQuery] = useState('');
  const [autoType, setAutoType] = useState('UNIVERSAL');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(null);
  const [copied, setCopied] = useState(false);
  const [telemetryStatus, setTelemetryStatus] = useState('STANDBY');

  // Intelligent type detection on the fly
  useEffect(() => {
    const q = query.trim();
    if (!q) {
      setAutoType('UNIVERSAL');
      return;
    }
    if (/^(?:[0-9]{1,3}\.){3}[0-9]{1,3}$/.test(q)) {
      setAutoType('IPV4_NETWORK');
    } else if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(q)) {
      setAutoType('EMAIL_IDENTITY');
    } else if (/^(1|3|bc1)[a-zA-HJ-NP-Z0-9]{25,39}$/.test(q)) {
      setAutoType('BITCOIN_WALLET');
    } else if (/^0x[a-fA-F0-9]{40}$/.test(q)) {
      setAutoType('ETHEREUM_WALLET');
    } else if (q.includes('.') && !q.includes(' ') && !q.includes('@')) {
      setAutoType('FQDN_DOMAIN');
    } else if (/^[a-zA-Z0-9_.-]{3,30}$/.test(q)) {
      setAutoType('HANDLE_GAMERTAG');
    } else {
      setAutoType('RAW_OBSERVABLE');
    }
  }, [query]);

  const executeRecon = async (targetQuery) => {
    const target = (targetQuery || query).trim();
    if (!target) return;

    setLoading(true);
    setTelemetryStatus('DISPATCHING_SENSORS');
    setResults(null);

    const t0 = performance.now();
    const res = {
      target,
      detectedVector: autoType,
      caseId: `BL-${Math.floor(100000 + Math.random() * 900000)}`,
      timestamp: new Date().toISOString()
    };

    const fetchers = [];

    // IP / Domain sensors
    if (autoType === 'IPV4_NETWORK' || autoType === 'FQDN_DOMAIN' || autoType === 'RAW_OBSERVABLE') {
      fetchers.push(
        fetch(`/api/osint/ip/${encodeURIComponent(target)}`)
          .then(r => r.json())
          .then(d => { res.ip = d.data; })
          .catch(() => {})
      );
    }

    if (autoType === 'FQDN_DOMAIN' || target.includes('.')) {
      fetchers.push(
        fetch(`/api/osint/dns/${encodeURIComponent(target)}`)
          .then(r => r.json())
          .then(d => { res.dns = d; })
          .catch(() => {})
      );
      fetchers.push(
        fetch(`/api/osint/subdomains/${encodeURIComponent(target)}`)
          .then(r => r.json())
          .then(d => { res.subdomains = d; })
          .catch(() => {})
      );
      fetchers.push(
        fetch(`/api/osint/headers/${encodeURIComponent(target)}`)
          .then(r => r.json())
          .then(d => { res.headers = d; })
          .catch(() => {})
      );
      fetchers.push(
        fetch(`/api/osint/threat/${encodeURIComponent(target)}`)
          .then(r => r.json())
          .then(d => { res.threat = d; })
          .catch(() => {})
      );
    }

    // Identity / Handle / Gamer sensors
    if (autoType === 'HANDLE_GAMERTAG' || (!target.includes('.') && !target.includes('@'))) {
      fetchers.push(
        fetch(`/api/osint/username/${encodeURIComponent(target)}`)
          .then(r => r.json())
          .then(d => { res.username = d; })
          .catch(() => {})
      );
      // Check if it's also a Minecraft player
      fetchers.push(
        fetch(`/api/osint/minecraft/${encodeURIComponent(target)}`)
          .then(r => r.json())
          .then(d => { if (d.success) res.minecraft = d; })
          .catch(() => {})
      );
    }

    // Email sensors
    if (autoType === 'EMAIL_IDENTITY' || target.includes('@')) {
      fetchers.push(
        fetch(`/api/osint/email/${encodeURIComponent(target)}`)
          .then(r => r.json())
          .then(d => { res.email = d; })
          .catch(() => {})
      );
    }

    // Crypto
    if (autoType === 'BITCOIN_WALLET' || autoType === 'ETHEREUM_WALLET' || target.startsWith('0x') || target.startsWith('bc1') || target.startsWith('1')) {
      fetchers.push(
        fetch(`/api/osint/crypto/${encodeURIComponent(target)}`)
          .then(r => r.json())
          .then(d => { res.crypto = d; })
          .catch(() => {})
      );
    }

    try {
      await Promise.all(fetchers);
      const elapsed = ((performance.now() - t0) / 1000).toFixed(2);
      res.latency = `${elapsed}s`;
      setResults(res);
      setTelemetryStatus(`CORRELATED (${elapsed}s)`);

      onSaveToHistory({
        target,
        type: autoType,
        caseId: res.caseId,
        timestamp: res.timestamp,
        resultCount: (res.username?.matchCount || 0) + (res.subdomains?.count || 0) + (res.ip ? 1 : 0) + (res.minecraft ? 1 : 0)
      });
    } catch (err) {
      setTelemetryStatus('FAILED');
    } finally {
      setLoading(false);
    }
  };

  const copyDossier = () => {
    if (!results) return;
    navigator.clipboard.writeText(JSON.stringify(results, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const exportDossier = () => {
    if (!results) return;
    const blob = new Blob([JSON.stringify(results, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `dossier-${results.target}-${results.caseId}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="w-full max-w-5xl mx-auto px-4 pt-16 pb-28">
      {/* Hero Header */}
      <div className="flex flex-col items-center text-center mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-[11px] font-mono text-zinc-400 mb-6 shadow-sm">
          <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse"></span>
          <span>100% OUT-OF-BAND &middot; ZERO TARGET INTERACTION</span>
        </div>

        <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white mb-4 font-mono">
          breach.love
        </h1>

        <p className="text-zinc-400 text-xs sm:text-sm max-w-lg font-mono">
          Unified passive intelligence aggregator. Drop any observable: IP, handle, email, domain, crypto address or Minecraft tag.
        </p>
      </div>

      {/* Autonomous Omni-Search Terminal */}
      <div className="w-full max-w-3xl mx-auto mb-10">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            executeRecon();
          }}
          className="relative rounded-2xl bg-zinc-950/90 border border-white/15 p-2 shadow-2xl backdrop-blur-2xl focus-within:border-white/40 transition-all duration-300"
        >
          <div className="flex items-center px-3 py-2">
            <Terminal className="w-5 h-5 text-zinc-500 mr-3 shrink-0" />

            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Paste any observable (e.g. 1.1.1.1, torvalds, github.com, satoshi@gmx.com)..."
              className="w-full bg-transparent text-white font-mono text-xs sm:text-sm focus:outline-none placeholder-zinc-600"
            />

            {/* Live Auto-detect badge */}
            <div className="hidden sm:flex items-center mr-2 px-2.5 py-1 rounded-md bg-white/10 text-zinc-300 font-mono text-[10px] tracking-wider uppercase border border-white/10 shrink-0">
              {autoType.replace('_', ' ')}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-mono font-bold bg-white text-black hover:bg-zinc-200 active:scale-95 transition-all shadow-[0_0_15px_rgba(255,255,255,0.25)] shrink-0"
            >
              {loading ? (
                <>
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  <span>Harvesting</span>
                </>
              ) : (
                <>
                  <Search className="w-3.5 h-3.5" />
                  <span>Synthesize</span>
                </>
              )}
            </button>
          </div>

          {/* Quick sensors status line under input */}
          <div className="pt-2 px-3 pb-1 border-t border-white/5 flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono text-zinc-500">
            <div className="flex items-center gap-3">
              <span className="text-zinc-400">TELEMETRY: <strong className="text-white">{telemetryStatus}</strong></span>
              <span>CT LOGS &bull; DoH 1.1.1.1 &bull; WHOIS/ASN &bull; IDENTITY</span>
            </div>
            <span>ZERO AUTH &bull; PASSIVE ONLY</span>
          </div>
        </form>
      </div>

      {/* FORENSIC RESULTS DOSSIER */}
      {results && (
        <div className="w-full max-w-4xl mx-auto space-y-4 animate-fadeIn font-mono">
          {/* Dossier metadata bar */}
          <div className="p-4 rounded-xl bg-zinc-950 border border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span className="text-zinc-500">CASE ID:</span>
              <span className="text-white font-bold">{results.caseId}</span>
              <span className="text-zinc-600">/</span>
              <span className="text-zinc-400">TARGET:</span>
              <span className="text-white font-bold">{results.target}</span>
              <span className="text-zinc-500">({results.latency})</span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={copyDossier}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-zinc-300 hover:text-white hover:bg-white/10 text-xs transition-colors"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'JSON'}</span>
              </button>
              <button
                onClick={exportDossier}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white text-black font-semibold text-xs hover:bg-zinc-200 transition-all shadow-[0_0_12px_rgba(255,255,255,0.2)]"
              >
                <FileDown className="w-3.5 h-3.5" />
                <span>Export Dossier</span>
              </button>
            </div>
          </div>

          {/* Minecraft hit if found */}
          {results.minecraft && (
            <div className="p-5 rounded-2xl bg-zinc-950 border border-white/10 flex flex-col sm:flex-row items-center gap-6">
              <img
                src={results.minecraft.body_render}
                alt="Minecraft Skin"
                className="w-20 h-40 object-contain drop-shadow-[0_0_15px_rgba(255,255,255,0.15)]"
              />
              <div className="flex-1 space-y-2 text-xs w-full">
                <div className="text-zinc-500 text-[10px] pb-1 border-b border-white/5">
                  MOJANG RECON TELEMETRY
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-zinc-400">PLAYER NAME:</span>
                  <span className="text-white font-bold">{results.minecraft.username}</span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-zinc-400">UUID:</span>
                  <span className="text-zinc-300 select-all">{results.minecraft.uuid}</span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-zinc-400">AVATAR STREAM:</span>
                  <a href={results.minecraft.avatar_url} target="_blank" rel="noreferrer" className="text-white hover:underline flex items-center gap-1">
                    Open Render <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>
          )}

          {/* Grid of Results */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Network / IP */}
            {results.ip && (
              <div className="p-4 rounded-xl bg-zinc-950 border border-white/10 text-xs space-y-2">
                <div className="flex items-center justify-between pb-2 border-b border-white/10 text-[11px]">
                  <span className="text-white font-bold">NETWORK & GEOLOCATION</span>
                  <span className="text-emerald-400 text-[10px]">LIVE</span>
                </div>
                <div className="flex justify-between text-zinc-400">
                  <span>IP:</span> <span className="text-white font-bold">{results.ip.ip}</span>
                </div>
                <div className="flex justify-between text-zinc-400">
                  <span>ASN:</span> <span className="text-white">{results.ip.asn || 'N/A'}</span>
                </div>
                <div className="flex justify-between text-zinc-400">
                  <span>ISP:</span> <span className="text-white truncate max-w-[200px]">{results.ip.isp}</span>
                </div>
                <div className="flex justify-between text-zinc-400">
                  <span>LOCATION:</span> <span className="text-white">{results.ip.city}, {results.ip.country}</span>
                </div>
                <div className="flex justify-between text-zinc-400">
                  <span>TIMEZONE:</span> <span className="text-white">{results.ip.timezone || 'UTC'}</span>
                </div>
              </div>
            )}

            {/* DNS Records */}
            {results.dns && (
              <div className="p-4 rounded-xl bg-zinc-950 border border-white/10 text-xs space-y-2">
                <div className="flex items-center justify-between pb-2 border-b border-white/10 text-[11px]">
                  <span className="text-white font-bold">CLOUDFLARE DoH RESOLVER</span>
                  <span className="text-zinc-500 text-[10px]">1.1.1.1</span>
                </div>
                <div className="space-y-1.5 max-h-36 overflow-y-auto">
                  {results.dns.records?.map((r, i) => (
                    r.records?.length > 0 && (
                      <div key={i} className="text-[11px] text-zinc-300">
                        <span className="text-white font-bold">{r.type}:</span> {r.records[0]?.data}
                      </div>
                    )
                  ))}
                </div>
              </div>
            )}

            {/* Subdomains CT Logs */}
            {results.subdomains && (
              <div className="p-4 rounded-xl bg-zinc-950 border border-white/10 text-xs space-y-2 md:col-span-2">
                <div className="flex items-center justify-between pb-2 border-b border-white/10 text-[11px]">
                  <span className="text-white font-bold">PASSIVE CERTIFICATE TRANSPARENCY (crt.sh)</span>
                  <span className="text-zinc-400 text-[10px]">{results.subdomains.count || 0} subdomains discovered</span>
                </div>
                <div className="flex flex-wrap gap-1.5 max-h-32 overflow-y-auto">
                  {results.subdomains.subdomains?.map((s, idx) => (
                    <span key={idx} className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-zinc-300 text-[11px]">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Username Footprint */}
            {results.username && (
              <div className="p-4 rounded-xl bg-zinc-950 border border-white/10 text-xs space-y-2 md:col-span-2">
                <div className="flex items-center justify-between pb-2 border-b border-white/10 text-[11px]">
                  <span className="text-white font-bold">CROSS-PLATFORM FOOTPRINT (@{results.username.username})</span>
                  <span className="text-zinc-400 text-[10px]">{results.username.matchCount} confirmed</span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {results.username.results?.map((p, idx) => (
                    <a
                      key={idx}
                      href={p.profileUrl || '#'}
                      target={p.profileUrl ? '_blank' : '_self'}
                      rel="noreferrer"
                      className={`p-2.5 rounded-lg border flex items-center justify-between ${
                        p.exists
                          ? 'bg-white/5 border-white/20 text-white hover:border-white/40'
                          : 'bg-black border-white/5 text-zinc-700 pointer-events-none'
                      }`}
                    >
                      <span className="truncate">{p.platform}</span>
                      <span className={`w-1.5 h-1.5 rounded-full ${p.exists ? 'bg-emerald-400' : 'bg-zinc-800'}`}></span>
                    </a>
                  ))}
                </div>
              </div>
            )}

            {/* Email Intel */}
            {results.email && (
              <div className="p-4 rounded-xl bg-zinc-950 border border-white/10 text-xs space-y-2 md:col-span-2">
                <div className="flex items-center justify-between pb-2 border-b border-white/10 text-[11px]">
                  <span className="text-white font-bold">EMAIL ROUTING & GRAVATAR</span>
                  <span className={results.email.is_disposable ? 'text-red-400 font-bold' : 'text-emerald-400'}>
                    {results.email.is_disposable ? 'BURNER DETECTED' : 'LEGIT'}
                  </span>
                </div>
                <div className="flex justify-between text-zinc-400">
                  <span>MX RECORDS:</span>
                  <span className="text-white">{results.email.mx_valid ? 'CONFIRMED ROUTABLE' : 'NONE'}</span>
                </div>
                {results.email.gravatar?.has_avatar && (
                  <div className="flex items-center gap-3 pt-1">
                    <img src={results.email.gravatar.avatar_url} alt="Gravatar" className="w-10 h-10 rounded-full border border-white/20" />
                    <span className="text-zinc-300">Public profile avatar linked</span>
                  </div>
                )}
              </div>
            )}

            {/* Crypto Ledger */}
            {results.crypto && (
              <div className="p-4 rounded-xl bg-zinc-950 border border-white/10 text-xs space-y-2 md:col-span-2">
                <div className="flex items-center justify-between pb-2 border-b border-white/10 text-[11px]">
                  <span className="text-white font-bold">BLOCKCHAIN LEDGER ({results.crypto.network})</span>
                  <span className="text-emerald-400 font-bold">{results.crypto.final_balance || 'CONFIRMED'}</span>
                </div>
                <div className="text-zinc-300 break-all select-all">{results.crypto.address}</div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
