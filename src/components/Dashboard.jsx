import React, { useState, useEffect } from 'react';
import {
  Search, Shield, Globe, Terminal, Cpu, Database, Network, FileDown,
  ExternalLink, CheckCircle, AlertTriangle, AlertCircle, RefreshCw,
  Plus, Copy, Layers, Share2, Eye, Server, Lock, ArrowUpRight
} from 'lucide-react';
import CorrelationGraph from './CorrelationGraph';

export default function Dashboard({
  initialQuery,
  onOpenCustomModal,
  modulesList,
  onRegisterCustom
}) {
  const [activeTab, setActiveTab] = useState('search'); // 'search' | 'modules' | 'graph' | 'logs'
  const [query, setQuery] = useState(initialQuery || '1.1.1.1');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(null);
  const [logs, setLogs] = useState([]);
  const [copied, setCopied] = useState(false);
  const [filterCategory, setFilterCategory] = useState('ALL');

  // Trigger search on mount if initialQuery provided
  useEffect(() => {
    if (initialQuery) {
      setQuery(initialQuery);
      executeSearch(initialQuery);
    } else {
      executeSearch('1.1.1.1');
    }
    fetchLogs();
  }, [initialQuery]);

  const fetchLogs = async () => {
    try {
      const resp = await fetch('/api/logs');
      const data = await resp.json();
      if (data.success) {
        setLogs(data.logs);
      }
    } catch (err) {
      console.error('Failed to fetch logs:', err);
    }
  };

  const executeSearch = async (targetToSearch) => {
    const target = (targetToSearch || query).trim();
    if (!target) return;

    setLoading(true);
    setResults(null);

    try {
      // 1. Ask omni endpoint to classify
      const omniResp = await fetch('/api/osint/omni', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: target })
      });
      const omniData = await omniResp.json();
      const detected = omniData.detectedType;

      const newResults = {
        query: target,
        type: detected,
        timestamp: new Date().toISOString()
      };

      // 2. Fetch relevant APIs based on detected type or run parallel scan
      const fetchPromises = [];

      // Always try IP intel if valid IP or domain
      if (detected === 'IP' || detected === 'DOMAIN') {
        fetchPromises.push(
          fetch(`/api/osint/ip/${encodeURIComponent(target)}`)
            .then(r => r.json())
            .then(d => { newResults.ip = d.data; })
            .catch(() => {})
        );
      }

      // DNS + Subdomains + Headers + Threat for domains
      if (detected === 'DOMAIN') {
        fetchPromises.push(
          fetch(`/api/osint/dns/${encodeURIComponent(target)}`)
            .then(r => r.json())
            .then(d => { newResults.dns = d; })
            .catch(() => {})
        );
        fetchPromises.push(
          fetch(`/api/osint/subdomains/${encodeURIComponent(target)}`)
            .then(r => r.json())
            .then(d => { newResults.subdomains = d; })
            .catch(() => {})
        );
        fetchPromises.push(
          fetch(`/api/osint/headers/${encodeURIComponent(target)}`)
            .then(r => r.json())
            .then(d => { newResults.headers = d; })
            .catch(() => {})
        );
        fetchPromises.push(
          fetch(`/api/osint/threat/${encodeURIComponent(target)}`)
            .then(r => r.json())
            .then(d => { newResults.threat = d; })
            .catch(() => {})
        );
      }

      // Username search
      if (detected === 'USERNAME' || (!target.includes('.') && !target.includes('@'))) {
        fetchPromises.push(
          fetch(`/api/osint/username/${encodeURIComponent(target)}`)
            .then(r => r.json())
            .then(d => { newResults.username = d; })
            .catch(() => {})
        );
      }

      // Email search
      if (detected === 'EMAIL' || target.includes('@')) {
        fetchPromises.push(
          fetch(`/api/osint/email/${encodeURIComponent(target)}`)
            .then(r => r.json())
            .then(d => { newResults.email = d; })
            .catch(() => {})
        );
      }

      // Crypto search
      if (detected === 'CRYPTO') {
        fetchPromises.push(
          fetch(`/api/osint/crypto/${encodeURIComponent(target)}`)
            .then(r => r.json())
            .then(d => { newResults.crypto = d; })
            .catch(() => {})
        );
      }

      await Promise.all(fetchPromises);
      setResults(newResults);
      fetchLogs();
    } catch (err) {
      console.error('Search failed:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleExportDossier = () => {
    if (!results) return;
    const jsonStr = JSON.stringify(results, null, 2);
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `breach-love-dossier-${results.query}-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const filteredModules = modulesList.filter((m) =>
    filterCategory === 'ALL' ? true : m.category.toUpperCase() === filterCategory.toUpperCase()
  );

  return (
    <div className="relative z-10 w-full max-w-6xl mx-auto px-4 pt-24 pb-20">
      {/* Top dashboard control bar */}
      <div className="rounded-2xl p-4 sm:p-5 bg-zinc-950/80 border border-white/10 backdrop-blur-2xl shadow-2xl mb-8">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
          {/* Query input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              executeSearch(query);
            }}
            className="flex items-center w-full lg:max-w-xl bg-black/60 border border-white/10 rounded-xl px-3 py-1.5 focus-within:border-white/30 transition-all"
          >
            <Search className="w-4 h-4 text-zinc-500 mr-2 shrink-0" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search target IP, Domain, Email, Username, or Crypto..."
              className="w-full bg-transparent text-white font-mono text-xs sm:text-sm focus:outline-none placeholder-zinc-600"
            />
            <button
              type="submit"
              disabled={loading}
              className="px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-white text-black hover:bg-zinc-200 active:scale-95 transition-all shrink-0 ml-2"
            >
              {loading ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : 'Run Recon'}
            </button>
          </form>

          {/* Navigation tabs */}
          <div className="flex items-center gap-1.5 p-1 rounded-xl bg-white/5 border border-white/10 self-stretch sm:self-auto overflow-x-auto">
            <button
              onClick={() => setActiveTab('search')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                activeTab === 'search'
                  ? 'bg-white text-black shadow-sm font-semibold'
                  : 'text-zinc-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <Terminal className="w-3.5 h-3.5" />
              <span>Results</span>
            </button>
            <button
              onClick={() => setActiveTab('graph')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                activeTab === 'graph'
                  ? 'bg-white text-black shadow-sm font-semibold'
                  : 'text-zinc-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <Network className="w-3.5 h-3.5" />
              <span>Link Graph</span>
            </button>
            <button
              onClick={() => setActiveTab('modules')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                activeTab === 'modules'
                  ? 'bg-white text-black shadow-sm font-semibold'
                  : 'text-zinc-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <Cpu className="w-3.5 h-3.5" />
              <span>Modules ({modulesList.length})</span>
            </button>
            <button
              onClick={() => setActiveTab('logs')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                activeTab === 'logs'
                  ? 'bg-white text-black shadow-sm font-semibold'
                  : 'text-zinc-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <Database className="w-3.5 h-3.5" />
              <span>Audit Log</span>
            </button>
          </div>
        </div>
      </div>

      {/* TAB 1: SEARCH RESULTS */}
      {activeTab === 'search' && (
        <div className="space-y-6 animate-fadeIn">
          {/* Header with target overview and export button */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 p-4 rounded-xl bg-zinc-950/60 border border-white/10 font-mono text-xs">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span className="text-zinc-400">TARGET:</span>
              <span className="text-white font-bold">{results?.query || query}</span>
              <span className="px-2 py-0.5 rounded bg-white/10 text-zinc-300 text-[10px]">
                {results?.type || 'CLASSIFIED'}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => copyToClipboard(JSON.stringify(results || {}, null, 2))}
                className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-zinc-300 hover:text-white hover:bg-white/10 text-[11px]"
              >
                <Copy className="w-3 h-3" />
                <span>{copied ? 'Copied!' : 'Copy JSON'}</span>
              </button>
              <button
                onClick={handleExportDossier}
                className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white text-black font-semibold hover:bg-zinc-200 text-[11px]"
              >
                <FileDown className="w-3 h-3" />
                <span>Export Dossier</span>
              </button>
            </div>
          </div>

          {loading ? (
            <div className="py-24 text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-white/5 border border-white/10 text-white mb-4 animate-spin">
                <RefreshCw className="w-5 h-5" />
              </div>
              <h3 className="text-white font-semibold text-base mb-1">Harvesting Passive Telemetry...</h3>
              <p className="text-zinc-500 font-mono text-xs">Querying crt.sh, DoH, WHOIS/ASN, threat indices and identity footprints.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* 1. IP & ASN Intelligence Card */}
              {results?.ip && (
                <div className="rounded-2xl p-5 bg-zinc-950/70 border border-white/10 backdrop-blur-xl">
                  <div className="flex items-center justify-between pb-3 mb-4 border-b border-white/10">
                    <div className="flex items-center gap-2">
                      <Globe className="w-4 h-4 text-white" />
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-white">
                        Network & Geolocation Intel
                      </h4>
                    </div>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                      LIVE
                    </span>
                  </div>

                  <div className="space-y-2 font-mono text-xs">
                    <div className="flex justify-between py-1 border-b border-white/5">
                      <span className="text-zinc-500">IP Address:</span>
                      <span className="text-white font-semibold">{results.ip.ip}</span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-white/5">
                      <span className="text-zinc-500">Autonomous System:</span>
                      <span className="text-white font-semibold">{results.ip.asn || 'N/A'}</span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-white/5">
                      <span className="text-zinc-500">ISP / Organization:</span>
                      <span className="text-white truncate max-w-[200px]">{results.ip.isp || results.ip.org || 'N/A'}</span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-white/5">
                      <span className="text-zinc-500">Location:</span>
                      <span className="text-white">{results.ip.city}, {results.ip.country} ({results.ip.country_code})</span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-white/5">
                      <span className="text-zinc-500">Coordinates:</span>
                      <span className="text-zinc-400">{results.ip.latitude}, {results.ip.longitude}</span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-white/5">
                      <span className="text-zinc-500">Timezone:</span>
                      <span className="text-zinc-400">{results.ip.timezone || 'UTC'}</span>
                    </div>

                    <div className="pt-2 flex flex-wrap gap-1.5">
                      <span className={`px-2 py-0.5 rounded text-[10px] ${results.ip.security?.is_vpn ? 'bg-amber-500/10 text-amber-300 border border-amber-500/20' : 'bg-white/5 text-zinc-500'}`}>
                        VPN: {results.ip.security?.is_vpn ? 'DETECTED' : 'NO'}
                      </span>
                      <span className={`px-2 py-0.5 rounded text-[10px] ${results.ip.security?.is_tor ? 'bg-red-500/10 text-red-300 border border-red-500/20' : 'bg-white/5 text-zinc-500'}`}>
                        TOR EXIT: {results.ip.security?.is_tor ? 'DETECTED' : 'NO'}
                      </span>
                      <span className={`px-2 py-0.5 rounded text-[10px] ${results.ip.security?.is_proxy ? 'bg-amber-500/10 text-amber-300 border border-amber-500/20' : 'bg-white/5 text-zinc-500'}`}>
                        PROXY: {results.ip.security?.is_proxy ? 'DETECTED' : 'NO'}
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* 2. DNS DoH Records Card */}
              {results?.dns && (
                <div className="rounded-2xl p-5 bg-zinc-950/70 border border-white/10 backdrop-blur-xl">
                  <div className="flex items-center justify-between pb-3 mb-4 border-b border-white/10">
                    <div className="flex items-center gap-2">
                      <Server className="w-4 h-4 text-white" />
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-white">
                        DoH DNS Resolution (1.1.1.1)
                      </h4>
                    </div>
                    <span className="text-[10px] font-mono text-zinc-500">
                      RFC 8484
                    </span>
                  </div>

                  <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
                    {results.dns.records?.map((rec, idx) => (
                      <div key={idx} className="p-2.5 rounded-xl bg-black/60 border border-white/5 font-mono text-xs">
                        <div className="flex items-center justify-between text-zinc-400 mb-1">
                          <span className="font-bold text-white text-[11px] px-1.5 py-0.2 bg-white/10 rounded">
                            {rec.type}
                          </span>
                          <span className="text-[10px]">{rec.records?.length || 0} answers</span>
                        </div>
                        {rec.records?.length > 0 ? (
                          <div className="space-y-1 mt-1.5">
                            {rec.records.map((r, rIdx) => (
                              <div key={rIdx} className="text-zinc-300 text-[11px] truncate">
                                → {r.data} <span className="text-zinc-600 text-[10px]">(TTL: {r.ttl})</span>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <span className="text-zinc-600 text-[10px]">No records found</span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 3. Certificate Transparency Subdomains Card */}
              {results?.subdomains && (
                <div className="rounded-2xl p-5 bg-zinc-950/70 border border-white/10 backdrop-blur-xl">
                  <div className="flex items-center justify-between pb-3 mb-4 border-b border-white/10">
                    <div className="flex items-center gap-2">
                      <Shield className="w-4 h-4 text-white" />
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-white">
                        CT Subdomain Discovery (crt.sh)
                      </h4>
                    </div>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/10 text-zinc-300">
                      {results.subdomains.count || 0} unique
                    </span>
                  </div>

                  <div className="max-h-64 overflow-y-auto pr-1 space-y-1.5 font-mono text-xs">
                    {results.subdomains.subdomains?.length > 0 ? (
                      results.subdomains.subdomains.map((sub, sIdx) => (
                        <div
                          key={sIdx}
                          onClick={() => executeSearch(sub)}
                          className="flex items-center justify-between p-2 rounded-lg bg-black/50 hover:bg-white/5 border border-white/5 hover:border-white/20 cursor-pointer transition-all"
                        >
                          <span className="text-zinc-300 truncate">{sub}</span>
                          <ArrowUpRight className="w-3.5 h-3.5 text-zinc-500 shrink-0" />
                        </div>
                      ))
                    ) : (
                      <div className="text-center py-8 text-zinc-500 text-xs font-mono">
                        No active CT log records found for this host.
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* 4. Web Security Headers Card */}
              {results?.headers && (
                <div className="rounded-2xl p-5 bg-zinc-950/70 border border-white/10 backdrop-blur-xl">
                  <div className="flex items-center justify-between pb-3 mb-4 border-b border-white/10">
                    <div className="flex items-center gap-2">
                      <Lock className="w-4 h-4 text-white" />
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-white">
                        Security Posture Score
                      </h4>
                    </div>
                    <span className="text-xs font-mono font-bold text-white px-2 py-0.5 rounded bg-white/10 border border-white/15">
                      {results.headers.securityScore || 0}/100
                    </span>
                  </div>

                  <div className="space-y-2 font-mono text-xs">
                    <div className="flex justify-between py-1 border-b border-white/5">
                      <span className="text-zinc-500">HSTS Strict Transport:</span>
                      <span className={results.headers.securityAudit?.hsts ? 'text-emerald-400' : 'text-zinc-600'}>
                        {results.headers.securityAudit?.hsts ? 'ENABLED' : 'MISSING'}
                      </span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-white/5">
                      <span className="text-zinc-500">Content Security Policy (CSP):</span>
                      <span className={results.headers.securityAudit?.csp ? 'text-emerald-400' : 'text-zinc-600'}>
                        {results.headers.securityAudit?.csp ? 'CONFIGURED' : 'MISSING'}
                      </span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-white/5">
                      <span className="text-zinc-500">X-Frame-Options (Clickjack):</span>
                      <span className={results.headers.securityAudit?.x_frame ? 'text-emerald-400' : 'text-zinc-600'}>
                        {results.headers.securityAudit?.x_frame ? 'PROTECTED' : 'NOT SET'}
                      </span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-white/5">
                      <span className="text-zinc-500">Server Banner:</span>
                      <span className="text-zinc-300">{results.headers.securityAudit?.server}</span>
                    </div>
                  </div>
                </div>
              )}

              {/* 5. Threat Intel Card */}
              {results?.threat && (
                <div className="rounded-2xl p-5 bg-zinc-950/70 border border-white/10 backdrop-blur-xl">
                  <div className="flex items-center justify-between pb-3 mb-4 border-b border-white/10">
                    <div className="flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4 text-white" />
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-white">
                        URLhaus Threat Intelligence
                      </h4>
                    </div>
                    <span className={`text-[10px] font-mono px-2 py-0.5 rounded ${
                      results.threat.threat === 'HIGH'
                        ? 'bg-red-500/20 text-red-400 border border-red-500/30'
                        : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                    }`}>
                      {results.threat.threat}
                    </span>
                  </div>

                  <div className="font-mono text-xs space-y-2">
                    <div className="flex justify-between py-1 border-b border-white/5">
                      <span className="text-zinc-500">Known Malicious URLs:</span>
                      <span className="text-white font-bold">{results.threat.url_count}</span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-white/5">
                      <span className="text-zinc-500">Engine Source:</span>
                      <span className="text-zinc-400">Abuse.ch Public Feed</span>
                    </div>
                  </div>
                </div>
              )}

              {/* 6. Username Footprint Card */}
              {results?.username && (
                <div className="rounded-2xl p-5 bg-zinc-950/70 border border-white/10 backdrop-blur-xl md:col-span-2">
                  <div className="flex items-center justify-between pb-3 mb-4 border-b border-white/10">
                    <div className="flex items-center gap-2">
                      <Cpu className="w-4 h-4 text-white" />
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-white">
                        Platform Footprint Scan (@{results.username.username})
                      </h4>
                    </div>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/10 text-zinc-300">
                      {results.username.matchCount} / {results.username.totalChecked} Platforms Claimed
                    </span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                    {results.username.results?.map((plat, pIdx) => (
                      <a
                        key={pIdx}
                        href={plat.profileUrl || '#'}
                        target={plat.profileUrl ? '_blank' : '_self'}
                        rel="noreferrer"
                        className={`p-3 rounded-xl border flex flex-col justify-between transition-all ${
                          plat.exists
                            ? 'bg-white/5 border-white/20 hover:border-white/40'
                            : 'bg-black/40 border-white/5 opacity-40 pointer-events-none'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xs font-semibold text-white">{plat.platform}</span>
                          <span className={`w-2 h-2 rounded-full ${plat.exists ? 'bg-emerald-400' : 'bg-zinc-700'}`}></span>
                        </div>
                        <span className="text-[10px] font-mono text-zinc-400 truncate">
                          {plat.exists ? (plat.name || 'Profile Active') : 'Unclaimed'}
                        </span>
                      </a>
                    ))}
                  </div>
                </div>
              )}

              {/* 7. Email Intel Card */}
              {results?.email && (
                <div className="rounded-2xl p-5 bg-zinc-950/70 border border-white/10 backdrop-blur-xl md:col-span-2">
                  <div className="flex items-center justify-between pb-3 mb-4 border-b border-white/10">
                    <div className="flex items-center gap-2">
                      <Shield className="w-4 h-4 text-white" />
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-white">
                        Email Deliverability & Profile Attribution
                      </h4>
                    </div>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/10 text-zinc-300">
                      {results.email.domain}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs">
                    <div className="space-y-2">
                      <div className="flex justify-between py-1 border-b border-white/5">
                        <span className="text-zinc-500">Disposable Burner Check:</span>
                        <span className={results.email.is_disposable ? 'text-red-400 font-bold' : 'text-emerald-400'}>
                          {results.email.is_disposable ? 'DETECTED DISPOSABLE' : 'LEGIT DOMAIN'}
                        </span>
                      </div>
                      <div className="flex justify-between py-1 border-b border-white/5">
                        <span className="text-zinc-500">MX Routing Valid:</span>
                        <span className={results.email.mx_valid ? 'text-emerald-400' : 'text-red-400'}>
                          {results.email.mx_valid ? 'CONFIRMED' : 'NO MX RECORDS'}
                        </span>
                      </div>
                    </div>

                    {results.email.gravatar?.has_avatar && (
                      <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/10">
                        <img
                          src={results.email.gravatar.avatar_url}
                          alt="Gravatar"
                          className="w-12 h-12 rounded-full border border-white/20"
                        />
                        <div>
                          <div className="text-white font-bold text-xs">
                            {results.email.gravatar.profile?.display_name || 'Public Gravatar Profile'}
                          </div>
                          <div className="text-zinc-400 text-[10px]">
                            {results.email.gravatar.profile?.location || 'Profile Linked to Hash'}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* 8. Crypto Ledger Card */}
              {results?.crypto && (
                <div className="rounded-2xl p-5 bg-zinc-950/70 border border-white/10 backdrop-blur-xl md:col-span-2">
                  <div className="flex items-center justify-between pb-3 mb-4 border-b border-white/10">
                    <div className="flex items-center gap-2">
                      <Database className="w-4 h-4 text-white" />
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-white">
                        Blockchain Ledger Telemetry ({results.crypto.network})
                      </h4>
                    </div>
                  </div>

                  <div className="font-mono text-xs space-y-2">
                    <div className="flex justify-between py-1 border-b border-white/5">
                      <span className="text-zinc-500">Address:</span>
                      <span className="text-white truncate max-w-sm">{results.crypto.address}</span>
                    </div>
                    {results.crypto.final_balance && (
                      <div className="flex justify-between py-1 border-b border-white/5">
                        <span className="text-zinc-500">Confirmed Balance:</span>
                        <span className="text-emerald-400 font-bold">{results.crypto.final_balance}</span>
                      </div>
                    )}
                    {results.crypto.n_tx !== undefined && (
                      <div className="flex justify-between py-1 border-b border-white/5">
                        <span className="text-zinc-500">Total Lifetime Transactions:</span>
                        <span className="text-white">{results.crypto.n_tx}</span>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* TAB 2: LINK GRAPH */}
      {activeTab === 'graph' && (
        <div className="animate-fadeIn">
          <CorrelationGraph targetData={results} query={results?.query || query} />
        </div>
      )}

      {/* TAB 3: MODULES MATRIX */}
      {activeTab === 'modules' && (
        <div className="space-y-6 animate-fadeIn">
          {/* Header */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-5 rounded-2xl bg-zinc-950/80 border border-white/10">
            <div>
              <h3 className="text-lg font-bold text-white mb-1">OSINT & CSINT Module Matrix</h3>
              <p className="text-xs text-zinc-400">
                Plug-and-play architecture. Dock your custom breach databases, credential scrapers, or private feeds.
              </p>
            </div>

            <button
              onClick={onOpenCustomModal}
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-white text-black hover:bg-zinc-200 transition-all shadow-[0_0_20px_rgba(255,255,255,0.2)] shrink-0"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Dock Custom Module</span>
            </button>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2 text-xs">
            {['ALL', 'IDENTITY', 'NETWORK', 'INFRASTRUCTURE', 'RECONNAISSANCE', 'THREAT INTEL', 'FINANCIAL', 'BREACH DB'].map(
              (cat, cIdx) => (
                <button
                  key={cIdx}
                  onClick={() => setFilterCategory(cat)}
                  className={`px-3 py-1.5 rounded-full font-mono text-[11px] transition-all ${
                    filterCategory === cat
                      ? 'bg-white text-black font-semibold'
                      : 'bg-white/5 text-zinc-400 hover:text-white border border-white/5'
                  }`}
                >
                  {cat}
                </button>
              )
            )}
          </div>

          {/* Module Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredModules.map((m) => (
              <div
                key={m.id}
                className="p-5 rounded-2xl bg-zinc-950/70 border border-white/10 hover:border-white/20 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-semibold text-white">{m.name}</span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                      {m.status.toUpperCase()}
                    </span>
                  </div>

                  <p className="text-xs text-zinc-400 leading-relaxed mb-4">
                    {m.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-white/5 flex items-center justify-between font-mono text-[11px] text-zinc-500">
                  <span>API: <strong className="text-zinc-300">{m.freeApi}</strong></span>
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-white/5 text-zinc-400">v{m.version}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: AUDIT LOGS */}
      {activeTab === 'logs' && (
        <div className="rounded-2xl p-5 bg-zinc-950/80 border border-white/10 animate-fadeIn">
          <div className="flex items-center justify-between pb-3 mb-4 border-b border-white/10">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white">
              Recent Investigation Telemetry Log
            </h4>
            <span className="text-xs font-mono text-zinc-500">{logs.length} operations stored in memory</span>
          </div>

          <div className="space-y-2 font-mono text-xs max-h-96 overflow-y-auto pr-1">
            {logs.length > 0 ? (
              logs.map((log) => (
                <div
                  key={log.id}
                  className="p-3 rounded-xl bg-black/60 border border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                >
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-white/10 text-white font-bold">
                      {log.type}
                    </span>
                    <span className="text-white font-medium">{log.target}</span>
                  </div>

                  <div className="flex items-center gap-3 text-zinc-500 text-[11px]">
                    <span className="truncate max-w-xs">{log.summary}</span>
                    <span className="text-zinc-600 text-[10px]">
                      {new Date(log.timestamp).toLocaleTimeString()}
                    </span>
                  </div>
                </div>
              ))
            ) : (
              <div className="py-12 text-center text-zinc-600 font-mono text-xs">
                No recent activity recorded yet. Run a search to populate audit logs.
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
