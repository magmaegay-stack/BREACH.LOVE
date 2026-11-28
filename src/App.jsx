import React, { useState, useEffect } from 'react';
import { ExternalLink, RefreshCw } from 'lucide-react';
import ApiDocs from './ApiDocs';

export default function App() {
  const [route, setRoute] = useState(
    typeof window !== 'undefined' && window.location.pathname.startsWith('/api') ? '/api' : '/'
  );
  const [selectedType, setSelectedType] = useState('Username');
  const [searchTerm, setSearchTerm] = useState('');
  const [wildcard, setWildcard] = useState(false);
  const [caseSensitive, setCaseSensitive] = useState(false);
  const [loading, setLoading] = useState(false);
  const [records, setRecords] = useState(null);
  const [activeModal, setActiveModal] = useState(null);

  useEffect(() => {
    const handlePopState = () => {
      setRoute(window.location.pathname.startsWith('/api') ? '/api' : '/');
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigateTo = (path) => {
    if (typeof window !== 'undefined') {
      window.history.pushState(null, '', path);
    }
    setRoute(path);
    window.scrollTo(0, 0);
  };

  if (route === '/api') {
    return <ApiDocs onNavigate={navigateTo} />;
  }

  const searchTypes = [
    'Email', 'Username', 'Name', 'Password', 'Phone',
    'Domain', 'IP Address', 'Minecraft UUID', 'Steam ID', 'Discord ID'
  ];

  const handleSearch = async (e) => {
    if (e) e.preventDefault();
    const q = searchTerm.trim();
    if (!q) return;

    setLoading(true);
    setRecords(null);

    try {
      const resp = await fetch('/api/osint/execute', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query: q,
          type: selectedType,
          wildcard,
          caseSensitive
        })
      });
      const data = await resp.json();
      setRecords(data.records || []);
    } catch (err) {
      console.error(err);
      setRecords([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white font-mono flex flex-col items-center justify-start p-4 sm:p-8 select-none">
      {/* Brand Header & Top Pill Bar */}
      <div className="w-full max-w-4xl flex flex-col sm:flex-row items-center justify-between gap-4 mb-6 pb-4 border-b border-[#141414]">
        <div className="flex items-center gap-2">
          <span className="text-sm font-bold tracking-widest text-white">breach.love</span>
        </div>

        {/* TOP PILL BAR: [ API ] [ Telegram ] [ Contact ] */}
        <div className="inline-flex items-center gap-6 px-5 py-1.5 rounded-full bg-[#0a0a0a] border border-[#1f1f1f] text-xs text-zinc-300">
          <button
            type="button"
            onClick={() => navigateTo('/api')}
            className="hover:text-white transition-colors"
          >
            API
          </button>
          <a
            href="https://t.me/breachlovee"
            target="_blank"
            rel="noreferrer"
            className="hover:text-white transition-colors"
          >
            Telegram
          </a>
          <button
            type="button"
            onClick={() => setActiveModal('contact')}
            className="hover:text-white transition-colors"
          >
            Contact
          </button>
        </div>
      </div>

      <div className="w-full max-w-4xl flex flex-col items-center">
        {/* ROW 1: THE 10 SEARCH BUTTONS IN A LONG HORIZONTAL ROW */}
        <div className="w-full flex items-center gap-1.5 overflow-x-auto pb-2 mb-4 scrollbar-none">
          {searchTypes.map((type) => {
            const isSelected = selectedType === type;
            return (
              <button
                key={type}
                type="button"
                onClick={() => {
                  setSelectedType(type);
                  setRecords(null);
                }}
                className={`py-2 px-3.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all border ${
                  isSelected
                    ? 'bg-[#1f1f1f] text-white border-zinc-400 shadow-sm'
                    : 'bg-[#0a0a0a] text-zinc-400 border-[#1a1a1a] hover:border-zinc-700 hover:text-white'
                }`}
              >
                {type}
              </button>
            );
          })}
        </div>

        {/* ROW 2: LONG HORIZONTAL SEARCH BAR */}
        <form onSubmit={handleSearch} className="w-full space-y-2 mb-3">
          <div className="flex flex-col sm:flex-row items-stretch gap-2 w-full">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={`Search ${selectedType.toLowerCase()}...`}
              className="w-full px-4 py-3 rounded-xl bg-[#0a0a0a] border border-[#1f1f1f] text-white text-xs sm:text-sm placeholder-zinc-600 focus:outline-none focus:border-zinc-500 transition-colors"
            />

            <button
              type="submit"
              disabled={loading}
              className="px-8 py-3 rounded-xl bg-[#e6ebf0] hover:bg-white text-black font-bold text-xs sm:text-sm active:scale-98 transition-all shrink-0 flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  <span>Searching...</span>
                </>
              ) : (
                <span>Search</span>
              )}
            </button>
          </div>
        </form>

        {/* SEARCH OPTIONS */}
        <div className="w-full flex items-center justify-between text-xs text-zinc-400 mb-8 px-1">
          <span className="text-[11px] text-zinc-500">Search Options:</span>
          <div className="flex items-center gap-6">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={wildcard}
                onChange={(e) => setWildcard(e.target.checked)}
                className="w-3.5 h-3.5 rounded bg-zinc-900 border-zinc-700 text-white cursor-pointer"
              />
              <span>Wildcard</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={caseSensitive}
                onChange={(e) => setCaseSensitive(e.target.checked)}
                className="w-3.5 h-3.5 rounded bg-zinc-900 border-zinc-700 text-white cursor-pointer"
              />
              <span>Case Sensitive</span>
            </label>
          </div>
        </div>

        {/* RESULTS: REAL FINDINGS IN EXACT PHOTO FORMAT */}
        {records && (
          <div className="w-full space-y-3 animate-fadeIn">
            <div className="text-xs text-zinc-500 pb-1 border-b border-[#141414] flex justify-between">
              <span>FOUND {records.length} RESULTS FOR [{searchTerm}]</span>
              <span>FILTER: {selectedType.toUpperCase()}</span>
            </div>

            {records.length > 0 ? (
              records.map((rec, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-[#090909] border border-[#171717] hover:border-[#2a2a2a] transition-all"
                >
                  {/* Top right source tag */}
                  <div className="flex justify-end pb-2 mb-2 border-b border-[#141414]">
                    <span className="text-[11px] font-bold text-zinc-400 tracking-wider uppercase font-mono">
                      {rec.source}
                    </span>
                  </div>

                  {/* Field key-values */}
                  <div className="space-y-1 font-mono text-xs">
                    {rec.fields.map((f, fIdx) => (
                      <div key={fIdx} className="flex items-baseline">
                        <span className="w-28 sm:w-36 text-zinc-400 lowercase shrink-0 select-none">
                          {f.key}
                        </span>
                        {f.isLink ? (
                          <a
                            href={f.val}
                            target="_blank"
                            rel="noreferrer"
                            className="text-white hover:underline break-all inline-flex items-center gap-1"
                          >
                            <span>{f.val}</span>
                            <ExternalLink className="w-3 h-3 text-zinc-500" />
                          </a>
                        ) : (
                          <span className="text-white select-all break-all">
                            {f.val}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ))
            ) : (
              <div className="text-zinc-600 text-xs py-8 text-center font-mono">
                [0 results found for this query]
              </div>
            )}
          </div>
        )}
      </div>

      {/* POPUP MODAL */}
      {activeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="w-full max-w-sm rounded-xl bg-[#0c0c0c] border border-[#222222] p-5 shadow-2xl text-xs space-y-3 font-mono">
            <div className="flex items-center justify-between pb-2 border-b border-[#1f1f1f]">
              <span className="text-white font-bold uppercase">{activeModal}</span>
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                className="text-zinc-500 hover:text-white"
              >
                [close]
              </button>
            </div>

            {activeModal === 'telegram' && (
              <div className="space-y-2 text-zinc-300 font-mono">
                <p className="text-zinc-500">telegram channel:</p>
                <a
                  href="https://t.me/breachlovee"
                  target="_blank"
                  rel="noreferrer"
                  className="text-white hover:underline block select-all"
                >
                  t.me/breachlovee
                </a>
              </div>
            )}

            {activeModal === 'contact' && (
              <div className="space-y-3 text-zinc-300 font-mono">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-zinc-500">discord:</span>
                  <span className="text-white select-all">fp.m</span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-zinc-500">server:</span>
                  <a
                    href="https://discord.gg/W79YxXuPV"
                    target="_blank"
                    rel="noreferrer"
                    className="text-white hover:underline select-all"
                  >
                    discord.gg/W79YxXuPV
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
