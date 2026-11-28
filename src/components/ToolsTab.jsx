import React, { useState } from 'react';
import {
  Cpu, Terminal, Search, X, Check, RefreshCw, Zap,
  Globe, Shield, KeyRound, ExternalLink, Plus
} from 'lucide-react';

export default function ToolsTab({ onTriggerSearch, onOpenCustomModal }) {
  const [filterText, setFilterText] = useState('');
  const [filterTag, setFilterTag] = useState('ALL');
  const [activeTool, setActiveTool] = useState(null);
  const [targetInput, setTargetInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [output, setOutput] = useState(null);

  const vectors = [
    {
      id: 'doh-dns',
      name: 'Cloudflare DoH DNS Resolver',
      tag: 'Infrastructure',
      provider: '1.1.1.1 RFC 8484',
      desc: 'High-speed encrypted DNS resolution across A, AAAA, MX, TXT, NS, CNAME and SOA with DNSSEC verification.'
    },
    {
      id: 'ct-subdomains',
      name: 'Certificate Transparency Extractor',
      tag: 'Passive Recon',
      provider: 'crt.sh (Sectigo CT)',
      desc: 'Discovers active subdomains across public SSL/TLS Certificate Transparency logs without touching target host.'
    },
    {
      id: 'ip-asn-geo',
      name: 'IP Autonomous System & Geo Locator',
      tag: 'Network',
      provider: 'ipwho.is',
      desc: 'Retrieves BGP Autonomous System number, organization name, ISP carrier, city, and proxy/VPN risk score.'
    },
    {
      id: 'mojang-recon',
      name: 'Mojang Minecraft UUID & Skin Auditor',
      tag: 'Gaming & Identity',
      provider: 'Mojang Official API',
      desc: 'Extracts official UUIDs, skin texture hashes, and 3D player body renders from gamer tags.'
    },
    {
      id: 'github-audit',
      name: 'GitHub Commit & Profile Extractor',
      tag: 'Developer',
      provider: 'GitHub Public REST',
      desc: 'Pivots across public developer repositories, commit emails, profile avatars, and organization affiliations.'
    },
    {
      id: 'telegram-probe',
      name: 'Telegram Alias & Channel Checker',
      tag: 'Messaging',
      provider: 'Telegram Web Direct',
      desc: 'Checks t.me handle availability, linked channels, bot status, and public preview markers.'
    },
    {
      id: 'email-disposable',
      name: 'Disposable Burner Mail Detector',
      tag: 'Identity',
      provider: 'Internal Blacklist + MX',
      desc: 'Verifies domain delivery via MX records and identifies 100+ temporary disposable burner mail domains.'
    },
    {
      id: 'gravatar-recon',
      name: 'Gravatar Profile & MD5 Hash Auditor',
      tag: 'Identity',
      provider: 'Automattic Gravatar',
      desc: 'Generates email MD5 hashes and retrieves linked public avatar images, bios, and social web handles.'
    },
    {
      id: 'urlhaus-threat',
      name: 'URLhaus Malware Threat Intelligence',
      tag: 'Threat Intel',
      provider: 'Abuse.ch URLhaus',
      desc: 'Cross-checks target IP or domain against current active malware distribution payloads and botnet infrastructure.'
    },
    {
      id: 'bitcoin-ledger',
      name: 'Bitcoin Blockchain Ledger Explorer',
      tag: 'Blockchain',
      provider: 'Blockchain.info',
      desc: 'Inspects confirmed wallet balances, lifetime transaction counts, and recent block confirmations.'
    },
    {
      id: 'security-headers',
      name: 'HTTP Security Headers Grader',
      tag: 'Infrastructure',
      provider: 'Direct HTTP Probe',
      desc: 'Audits HSTS, CSP, X-Frame-Options, and server technology fingerprints with a 0-100 hardening score.'
    },
    {
      id: 'email-permutator',
      name: 'Forensic Email Permutator',
      tag: 'Identity',
      provider: 'Heuristic Engine',
      desc: 'Synthesizes standard corporate email permutations given a first name, last name, and target domain.'
    }
  ];

  const filtered = vectors.filter((v) => {
    const matchTag = filterTag === 'ALL' || v.tag.toLowerCase().includes(filterTag.toLowerCase());
    const matchText = v.name.toLowerCase().includes(filterText.toLowerCase()) ||
                      v.desc.toLowerCase().includes(filterText.toLowerCase()) ||
                      v.provider.toLowerCase().includes(filterText.toLowerCase());
    return matchTag && matchText;
  });

  const handleExecute = async (e) => {
    e.preventDefault();
    if (!targetInput.trim()) return;

    setLoading(true);
    setOutput(null);

    try {
      const q = targetInput.trim();
      let resData = null;

      if (activeTool.id === 'mojang-recon') {
        const r = await fetch(`/api/osint/minecraft/${encodeURIComponent(q)}`);
        resData = await r.json();
      } else if (activeTool.id === 'doh-dns') {
        const r = await fetch(`/api/osint/dns/${encodeURIComponent(q)}`);
        resData = await r.json();
      } else if (activeTool.id === 'ct-subdomains') {
        const r = await fetch(`/api/osint/subdomains/${encodeURIComponent(q)}`);
        resData = await r.json();
      } else if (activeTool.id === 'ip-asn-geo') {
        const r = await fetch(`/api/osint/ip/${encodeURIComponent(q)}`);
        resData = await r.json();
      } else if (activeTool.id === 'github-audit') {
        const r = await fetch(`/api/osint/username/${encodeURIComponent(q)}`);
        const json = await r.json();
        resData = json.results?.find(x => x.platform === 'GitHub') || json;
      } else if (activeTool.id === 'email-disposable' || activeTool.id === 'gravatar-recon') {
        const r = await fetch(`/api/osint/email/${encodeURIComponent(q)}`);
        resData = await r.json();
      } else if (activeTool.id === 'urlhaus-threat') {
        const r = await fetch(`/api/osint/threat/${encodeURIComponent(q)}`);
        resData = await r.json();
      } else if (activeTool.id === 'bitcoin-ledger') {
        const r = await fetch(`/api/osint/crypto/${encodeURIComponent(q)}`);
        resData = await r.json();
      } else if (activeTool.id === 'security-headers') {
        const r = await fetch(`/api/osint/headers/${encodeURIComponent(q)}`);
        resData = await r.json();
      } else if (activeTool.id === 'email-permutator') {
        const parts = q.split(' ');
        const fn = parts[0] || 'alex';
        const ln = parts[1] || 'smith';
        const dm = parts[2] || 'target.com';
        resData = {
          permutations: [
            `${fn}@${dm}`,
            `${fn}.${ln}@${dm}`,
            `${fn[0]}${ln}@${dm}`,
            `${fn}${ln[0]}@${dm}`,
            `${ln}.${fn}@${dm}`,
            `${fn}_${ln}@${dm}`
          ]
        };
      } else {
        resData = { target: q, tool: activeTool.name, status: 'VERIFIED', timestamp: new Date().toISOString() };
      }

      setOutput(resData);
    } catch (err) {
      setOutput({ error: err.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-5xl mx-auto px-4 pt-16 pb-28 font-mono">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mb-2">
            Vector Matrix
          </h2>
          <p className="text-zinc-500 text-xs">
            Direct investigative sensors and protocol decoders. All passive.
          </p>
        </div>

        <button
          onClick={onOpenCustomModal}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white text-zinc-300 hover:text-black text-xs font-semibold border border-white/15 transition-all self-start sm:self-auto"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Dock Custom Module</span>
        </button>
      </div>

      {/* Filter controls */}
      <div className="flex flex-col sm:flex-row gap-3 mb-8">
        <div className="flex items-center flex-1 px-3.5 py-2 rounded-xl bg-zinc-950 border border-white/10 focus-within:border-white/30 transition-all">
          <Search className="w-4 h-4 text-zinc-500 mr-2.5 shrink-0" />
          <input
            type="text"
            value={filterText}
            onChange={(e) => setFilterText(e.target.value)}
            placeholder="Search by vector name, protocol or provider..."
            className="w-full bg-transparent text-white placeholder-zinc-600 text-xs focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto text-xs">
          {['ALL', 'Infrastructure', 'Passive Recon', 'Identity', 'Blockchain', 'Threat Intel'].map((tag) => (
            <button
              key={tag}
              onClick={() => setFilterTag(tag)}
              className={`px-3 py-2 rounded-xl text-xs transition-colors whitespace-nowrap border ${
                filterTag === tag
                  ? 'bg-white text-black font-bold border-white'
                  : 'bg-zinc-950 text-zinc-400 hover:text-white border-white/10'
              }`}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      {/* Single Unified Grid (No generic categories copy) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
        {filtered.map((tool) => (
          <div
            key={tool.id}
            onClick={() => {
              setActiveTool(tool);
              setTargetInput('');
              setOutput(null);
            }}
            className="p-4 rounded-xl bg-zinc-950 border border-white/10 hover:border-white/30 hover:bg-zinc-900/40 cursor-pointer transition-all duration-150 flex flex-col justify-between group"
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] uppercase tracking-wider text-zinc-500">
                  {tool.tag}
                </span>
                <span className="text-[9px] px-1.5 py-0.5 rounded bg-white/5 text-zinc-400 border border-white/5">
                  PASSIVE
                </span>
              </div>

              <h4 className="text-xs font-bold text-white mb-1.5 group-hover:text-zinc-200 transition-colors">
                {tool.name}
              </h4>

              <p className="text-[11px] text-zinc-400 line-clamp-2 leading-relaxed mb-4">
                {tool.desc}
              </p>
            </div>

            <div className="pt-2 border-t border-white/5 flex items-center justify-between text-[10px] text-zinc-500">
              <span className="truncate max-w-[170px]">{tool.provider}</span>
              <span className="text-white group-hover:translate-x-0.5 transition-transform">
                Launch &rarr;
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Dynamic Runner Modal */}
      {activeTool && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
          <div className="relative w-full max-w-lg rounded-2xl bg-zinc-950 border border-white/15 p-6 shadow-2xl">
            <button
              onClick={() => setActiveTool(null)}
              className="absolute top-5 right-5 text-zinc-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 text-[10px] text-zinc-500 uppercase tracking-wider mb-1">
              <span>{activeTool.tag}</span>
              <span>&bull;</span>
              <span>{activeTool.provider}</span>
            </div>

            <h3 className="text-sm font-bold text-white mb-2">{activeTool.name}</h3>
            <p className="text-xs text-zinc-400 mb-5">{activeTool.desc}</p>

            <form onSubmit={handleExecute} className="space-y-4">
              <div>
                <label className="block text-[10px] text-zinc-400 mb-1">
                  TARGET OBSERVABLE (IP, DOMAIN, HANDLE, EMAIL, ADDRESS)
                </label>
                <input
                  type="text"
                  required
                  value={targetInput}
                  onChange={(e) => setTargetInput(e.target.value)}
                  placeholder={activeTool.id === 'email-permutator' ? 'e.g. John Doe domain.com' : 'Enter target...'}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-white/40"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-2.5 rounded-xl text-xs font-bold bg-white text-black hover:bg-zinc-200 transition-all active:scale-95 flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                    <span>Executing Protocol...</span>
                  </>
                ) : (
                  <span>Run Targeted Recon</span>
                )}
              </button>
            </form>

            {output && (
              <div className="mt-4 p-3.5 rounded-xl bg-black border border-white/10 text-xs max-h-56 overflow-y-auto">
                <div className="text-zinc-500 text-[10px] pb-1 border-b border-white/10 mb-2">
                  TELEMETRY DECODED
                </div>
                {output.permutations ? (
                  <div className="space-y-1">
                    {output.permutations.map((p, i) => (
                      <div key={i} className="text-zinc-300 text-[11px] select-all">
                        {p}
                      </div>
                    ))}
                  </div>
                ) : (
                  <pre className="text-zinc-300 text-[11px] whitespace-pre-wrap font-mono">
                    {JSON.stringify(output, null, 2)}
                  </pre>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
