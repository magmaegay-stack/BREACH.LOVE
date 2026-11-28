import React, { useState, useEffect } from 'react';
import { ExternalLink, RefreshCw, Copy, Check, CreditCard, Coins, ShieldCheck } from 'lucide-react';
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
  const [copiedKey, setCopiedKey] = useState(null);
  const [activeCrypto, setActiveCrypto] = useState('LTC');

  // Daily 20 Free Credits tracker
  const getTodayKey = () => new Date().toISOString().slice(0, 10);

  const [credits, setCredits] = useState(() => {
    if (typeof window === 'undefined') return 20;
    try {
      const storedDate = localStorage.getItem('bl_credits_date');
      const storedCredits = localStorage.getItem('bl_credits_count');
      const today = getTodayKey();
      if (storedDate === today && storedCredits !== null) {
        return parseInt(storedCredits, 10);
      }
      localStorage.setItem('bl_credits_date', today);
      localStorage.setItem('bl_credits_count', '20');
      return 20;
    } catch {
      return 20;
    }
  });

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

  const copyToClipboard = (text, key) => {
    if (typeof navigator !== 'undefined') {
      navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2000);
    }
  };

  if (route === '/api') {
    return <ApiDocs onNavigate={navigateTo} />;
  }

  const searchTypes = [
    'Email', 'Username', 'Name', 'Password', 'Phone',
    'Domain', 'IP Address', 'Minecraft UUID', 'Steam ID', 'Discord ID'
  ];

  const cryptoAddresses = {
    LTC: 'LdK1u5tPqWjK7e3K6y5jS3yF8wE4z9Q8mX',
    SOL: '7v7FpMG1g5sF9wS2k8yE4tPqWjK7e3K6y5jS3yF8wE4z',
    USDT: 'TRX7v7FpMG1g5sF9wS2k8yE4tPqWjK7e3K6y',
    BTC: 'bc1qpq8mxtp9wsk6y5js3yf8we4z9qk7e3k6y5js3y'
  };

  const handleSearch = async (e) => {
    if (e) e.preventDefault();
    const q = searchTerm.trim();
    if (!q) return;

    if (credits <= 0) {
      setActiveModal('prices');
      return;
    }

    setLoading(true);
    setRecords(null);

    // Deduct 1 credit
    const updated = Math.max(0, credits - 1);
    setCredits(updated);
    try {
      localStorage.setItem('bl_credits_count', String(updated));
    } catch {}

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
    <div className="min-h-screen bg-black text-zinc-100 font-mono flex flex-col items-center justify-start py-8 px-4 sm:px-8 select-none">
      {/* Brand Header & Top Pill Bar */}
      <div className="w-full max-w-5xl flex flex-col sm:flex-row items-center justify-between gap-5 mb-8 pb-5 border-b border-[#181818]">
        <div className="flex items-center gap-3">
          <span className="text-lg sm:text-xl font-black tracking-widest text-white uppercase">
            breach.love
          </span>
          <span className="text-xs px-2.5 py-0.5 rounded-full bg-[#111111] border border-[#222222] text-zinc-400">
            <strong className={credits > 0 ? "text-white" : "text-red-400"}>{credits}</strong> / 20 Credits
          </span>
        </div>

        {/* TOP PILL BAR: [ API ] [ Prices ] [ Telegram ] [ Contact ] */}
        <div className="inline-flex items-center gap-6 sm:gap-8 px-6 py-2.5 rounded-full bg-[#0c0c0c] border border-[#202020] text-sm text-zinc-300 shadow-md">
          <button
            type="button"
            onClick={() => navigateTo('/api')}
            className="hover:text-white transition-colors font-medium tracking-wide"
          >
            API
          </button>
          <button
            type="button"
            onClick={() => setActiveModal('prices')}
            className="hover:text-white transition-colors font-medium tracking-wide flex items-center gap-1.5"
          >
            <span>Prices</span>
            <span className="text-[10px] px-1.5 py-0.5 rounded bg-zinc-800 text-zinc-300 border border-zinc-700">buy</span>
          </button>
          <a
            href="https://t.me/breachlovee"
            target="_blank"
            rel="noreferrer"
            className="hover:text-white transition-colors font-medium tracking-wide"
          >
            Telegram
          </a>
          <button
            type="button"
            onClick={() => setActiveModal('contact')}
            className="hover:text-white transition-colors font-medium tracking-wide"
          >
            Contact
          </button>
        </div>
      </div>

      <div className="w-full max-w-5xl flex flex-col items-center">
        {/* ROW 1: THE 10 SEARCH BUTTONS SPREAD CLEANLY ACROSS FULL WIDTH */}
        <div className="w-full flex items-center justify-between gap-1.5 sm:gap-2 mb-6 overflow-x-auto scrollbar-none">
          {searchTypes.map((type) => {
            const isSelected = selectedType === type;
            const flexGrow = type === 'Minecraft UUID' ? 1.45 : type.length > 7 ? 1.1 : 0.85;
            return (
              <button
                key={type}
                type="button"
                onClick={() => {
                  setSelectedType(type);
                  setRecords(null);
                }}
                style={{ flex: `${flexGrow} 1 0%` }}
                className={`py-3 px-2 sm:px-3 rounded-xl font-semibold text-center whitespace-nowrap transition-all border ${
                  type === 'Minecraft UUID' ? 'text-[10px] sm:text-[11px] lg:text-[11.5px] tracking-tight' : 'text-xs lg:text-[12px]'
                } ${
                  isSelected
                    ? 'bg-[#222222] text-white border-zinc-400 shadow-[0_0_12px_rgba(255,255,255,0.08)] scale-[1.02]'
                    : 'bg-[#0b0b0b] text-zinc-400 border-[#1a1a1a] hover:border-zinc-700 hover:text-white'
                }`}
                title={type}
              >
                {type}
              </button>
            );
          })}
        </div>

        {/* ROW 2: LARGE, SUBSTANTIAL HORIZONTAL SEARCH BAR */}
        <form onSubmit={handleSearch} className="w-full space-y-3 mb-2">
          <div className="flex flex-col sm:flex-row items-stretch gap-3 w-full">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={`Search ${selectedType.toLowerCase()}...`}
              className="w-full px-5 py-4 rounded-2xl bg-[#0b0b0b] border border-[#222222] text-white text-sm sm:text-base placeholder-zinc-600 focus:outline-none focus:border-zinc-400 transition-all shadow-inner"
            />

            <button
              type="submit"
              disabled={loading}
              className="px-10 py-4 rounded-2xl bg-white hover:bg-zinc-200 text-black font-extrabold text-sm sm:text-base active:scale-98 transition-all shrink-0 flex items-center justify-center gap-2.5 shadow-lg"
            >
              {loading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Searching...</span>
                </>
              ) : (
                <span>Search</span>
              )}
            </button>
          </div>
        </form>

        {/* CREDITS & SEARCH OPTIONS */}
        <div className="w-full flex items-center justify-between text-xs sm:text-sm text-zinc-400 mb-8 px-2 font-mono">
          <div className="flex items-center gap-3">
            <span className="text-zinc-500 font-medium">Daily Free:</span>
            <span className={credits > 0 ? "text-zinc-300 font-bold" : "text-red-400 font-bold"}>
              {credits}/20 searches left today
            </span>
            {credits <= 3 && (
              <button
                type="button"
                onClick={() => setActiveModal('prices')}
                className="text-xs text-amber-400 hover:underline"
              >
                [Refill / Buy Credits]
              </button>
            )}
          </div>

          <div className="flex items-center gap-8">
            <label className="flex items-center gap-2.5 cursor-pointer hover:text-zinc-200 transition-colors">
              <input
                type="checkbox"
                checked={wildcard}
                onChange={(e) => setWildcard(e.target.checked)}
                className="w-4 h-4 rounded bg-zinc-900 border-zinc-700 text-white accent-white cursor-pointer"
              />
              <span>Wildcard</span>
            </label>

            <label className="flex items-center gap-2.5 cursor-pointer hover:text-zinc-200 transition-colors">
              <input
                type="checkbox"
                checked={caseSensitive}
                onChange={(e) => setCaseSensitive(e.target.checked)}
                className="w-4 h-4 rounded bg-zinc-900 border-zinc-700 text-white accent-white cursor-pointer"
              />
              <span>Case Sensitive</span>
            </label>
          </div>
        </div>

        {/* RESULTS: REAL FINDINGS IN COMFORTABLE, BOLD MONOSPACE CARDS */}
        {records && (
          <div className="w-full space-y-4 animate-fadeIn">
            <div className="text-xs sm:text-sm text-zinc-400 pb-2 border-b border-[#181818] flex justify-between font-bold tracking-wider">
              <span>FOUND {records.length} RESULTS FOR [{searchTerm}]</span>
              <span>FILTER: {selectedType.toUpperCase()}</span>
            </div>

            {records.length > 0 ? (
              records.map((rec, idx) => (
                <div
                  key={idx}
                  className="p-6 sm:p-7 rounded-2xl bg-[#0b0b0b] border border-[#1c1c1c] hover:border-[#2d2d2d] transition-all space-y-3 shadow-lg"
                >
                  {/* Top right source tag */}
                  <div className="flex justify-end pb-3 border-b border-[#181818]">
                    <span className="text-xs sm:text-sm font-extrabold text-zinc-300 tracking-wider uppercase font-mono">
                      {rec.source}
                    </span>
                  </div>

                  {/* Field key-values */}
                  <div className="space-y-2 font-mono">
                    {rec.fields.map((f, fIdx) => (
                      <div key={fIdx} className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4 py-0.5">
                        <span className="w-36 sm:w-48 text-xs sm:text-sm text-zinc-400 lowercase shrink-0 font-medium select-none">
                          {f.key}
                        </span>
                        {f.isLink ? (
                          <a
                            href={f.val}
                            target="_blank"
                            rel="noreferrer"
                            className="text-white hover:underline text-xs sm:text-base break-all inline-flex items-center gap-1.5"
                          >
                            <span>{f.val}</span>
                            <ExternalLink className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
                          </a>
                        ) : (
                          <span className="text-white text-xs sm:text-base select-all break-all leading-relaxed">
                            {f.val}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ))
            ) : (
              <div className="text-zinc-500 text-sm py-12 text-center font-mono tracking-wide">
                [0 results found for this query]
              </div>
            )}
          </div>
        )}
      </div>

      {/* POPUP MODALS */}
      {activeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
          {/* PRICES MODAL */}
          {activeModal === 'prices' && (
            <div className="w-full max-w-lg rounded-2xl bg-[#0e0e0e] border border-[#262626] p-6 sm:p-8 shadow-2xl space-y-6 font-mono text-xs sm:text-sm max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between pb-3 border-b border-[#222222]">
                <div className="flex items-center gap-2">
                  <Coins className="w-4 h-4 text-amber-400" />
                  <span className="text-white font-bold uppercase tracking-wider text-base">
                    Pricing & Refill Credits
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveModal(null)}
                  className="text-zinc-500 hover:text-white transition-colors"
                >
                  [close]
                </button>
              </div>

              {/* Status Banner */}
              <div className="p-3 rounded-xl bg-[#141414] border border-[#222222] flex items-center justify-between">
                <div>
                  <span className="text-zinc-400 block text-xs">Current Plan:</span>
                  <span className="text-white font-bold">Free Daily (20 Credits / Day)</span>
                </div>
                <span className="text-emerald-400 font-bold px-2.5 py-1 rounded-full bg-emerald-950/40 border border-emerald-900/60 text-xs">
                  Active ({credits}/20 Left)
                </span>
              </div>

              {/* Plans Grid */}
              <div className="space-y-3">
                <span className="text-xs text-zinc-500 uppercase tracking-wider font-bold block">
                  Select Package
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="p-4 rounded-xl bg-[#090909] border border-[#1f1f1f] space-y-2 hover:border-zinc-500 transition-all cursor-pointer">
                    <span className="text-xs text-zinc-400 font-bold block">STARTER</span>
                    <div className="text-lg font-black text-white">5€ / $5</div>
                    <span className="text-zinc-400 text-[11px] block">250 Search Credits</span>
                    <span className="text-[10px] text-zinc-500 block">No expiration</span>
                  </div>

                  <div className="p-4 rounded-xl bg-[#141414] border border-zinc-500 space-y-2 relative shadow-lg cursor-pointer">
                    <span className="absolute -top-2.5 right-3 text-[9px] px-2 py-0.5 rounded-full bg-white text-black font-extrabold uppercase">
                      Popular
                    </span>
                    <span className="text-xs text-zinc-300 font-bold block">PRO PACK</span>
                    <div className="text-lg font-black text-white">15€ / $15</div>
                    <span className="text-zinc-300 text-[11px] block">1,000 Search Credits</span>
                    <span className="text-[10px] text-zinc-500 block">High priority queue</span>
                  </div>

                  <div className="p-4 rounded-xl bg-[#090909] border border-[#1f1f1f] space-y-2 hover:border-zinc-500 transition-all cursor-pointer">
                    <span className="text-xs text-amber-400 font-bold block">LIFETIME</span>
                    <div className="text-lg font-black text-white">30€ / $30</div>
                    <span className="text-zinc-400 text-[11px] block">Unlimited Searches</span>
                    <span className="text-[10px] text-emerald-400 block">Full stealer dumps</span>
                  </div>
                </div>
              </div>

              {/* Payment Methods */}
              <div className="space-y-4 pt-2 border-t border-[#1f1f1f]">
                <span className="text-xs text-zinc-500 uppercase tracking-wider font-bold block">
                  Payment Methods
                </span>

                {/* Crypto Tabs */}
                <div className="p-4 rounded-xl bg-[#090909] border border-[#1f1f1f] space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-zinc-300 font-bold flex items-center gap-1.5">
                      <Coins className="w-3.5 h-3.5 text-amber-400" />
                      <span>Pay with Crypto</span>
                    </span>
                    <div className="flex items-center gap-1">
                      {['LTC', 'SOL', 'USDT', 'BTC'].map((coin) => (
                        <button
                          key={coin}
                          type="button"
                          onClick={() => setActiveCrypto(coin)}
                          className={`px-2 py-1 rounded text-[10px] font-bold transition-colors ${
                            activeCrypto === coin ? 'bg-white text-black' : 'bg-[#141414] text-zinc-400 hover:text-white'
                          }`}
                        >
                          {coin}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="p-3 rounded-lg bg-black border border-[#181818] space-y-1">
                    <div className="flex items-center justify-between text-[11px] text-zinc-500">
                      <span>{activeCrypto} Address:</span>
                      <button
                        type="button"
                        onClick={() => copyToClipboard(cryptoAddresses[activeCrypto], 'crypto')}
                        className="text-zinc-400 hover:text-white inline-flex items-center gap-1"
                      >
                        {copiedKey === 'crypto' ? (
                          <>
                            <Check className="w-3 h-3 text-emerald-400" />
                            <span className="text-emerald-400">Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                    <code className="text-white text-xs select-all break-all block">
                      {cryptoAddresses[activeCrypto]}
                    </code>
                  </div>
                </div>

                {/* PayPal */}
                <div className="p-4 rounded-xl bg-[#090909] border border-[#1f1f1f] flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CreditCard className="w-4 h-4 text-blue-400" />
                    <div>
                      <span className="text-xs text-white font-bold block">Pay with PayPal</span>
                      <span className="text-[11px] text-zinc-500 block">Friends & Family or Invoice</span>
                    </div>
                  </div>
                  <a
                    href="https://discord.gg/W79YxXuPV"
                    target="_blank"
                    rel="noreferrer"
                    className="px-3 py-1.5 rounded-lg bg-white hover:bg-zinc-200 text-black font-bold text-xs transition-colors"
                  >
                    Pay via Discord
                  </a>
                </div>
              </div>

              {/* Activation Support */}
              <div className="p-3 rounded-xl bg-[#121212] border border-[#222222] text-xs text-zinc-400 flex items-center justify-between">
                <span>Instant activation after payment:</span>
                <span className="text-white font-bold">Discord: fp.m</span>
              </div>
            </div>
          )}

          {/* TELEGRAM MODAL */}
          {activeModal === 'telegram' && (
            <div className="w-full max-w-md rounded-2xl bg-[#0e0e0e] border border-[#262626] p-6 shadow-2xl space-y-4 font-mono text-sm">
              <div className="flex items-center justify-between pb-3 border-b border-[#222222]">
                <span className="text-white font-bold uppercase tracking-wider">Telegram</span>
                <button
                  type="button"
                  onClick={() => setActiveModal(null)}
                  className="text-zinc-500 hover:text-white transition-colors"
                >
                  [close]
                </button>
              </div>

              <div className="space-y-3 text-zinc-300">
                <p className="text-zinc-400 text-xs">Official Channel & Database Updates:</p>
                <a
                  href="https://t.me/breachlovee"
                  target="_blank"
                  rel="noreferrer"
                  className="text-white hover:underline block text-base font-semibold select-all"
                >
                  t.me/breachlovee
                </a>
              </div>
            </div>
          )}

          {/* CONTACT MODAL */}
          {activeModal === 'contact' && (
            <div className="w-full max-w-md rounded-2xl bg-[#0e0e0e] border border-[#262626] p-6 shadow-2xl space-y-4 font-mono text-sm">
              <div className="flex items-center justify-between pb-3 border-b border-[#222222]">
                <span className="text-white font-bold uppercase tracking-wider">Contact</span>
                <button
                  type="button"
                  onClick={() => setActiveModal(null)}
                  className="text-zinc-500 hover:text-white transition-colors"
                >
                  [close]
                </button>
              </div>

              <div className="space-y-4 text-zinc-300 text-xs sm:text-sm">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-zinc-400">Discord:</span>
                  <span className="text-white font-bold select-all">fp.m</span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-zinc-400">Discord Server:</span>
                  <a
                    href="https://discord.gg/W79YxXuPV"
                    target="_blank"
                    rel="noreferrer"
                    className="text-white hover:underline font-semibold select-all"
                  >
                    discord.gg/W79YxXuPV
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
