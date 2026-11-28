import React, { useState } from 'react';
import { Shield, Zap, Check, Lock, KeyRound } from 'lucide-react';

export default function PricingTab() {
  const [selectedTier, setSelectedTier] = useState('analyst');
  const [cryptoCurrency, setCryptoCurrency] = useState('Monero (XMR)');
  const [promoCode, setPromoCode] = useState('');
  const [invoking, setInvoking] = useState(false);

  const tiers = [
    {
      id: 'operative',
      title: 'OPERATIVE NODE',
      price: '€19',
      period: '/ month',
      desc: 'Essential passive intelligence for solo forensic investigators.',
      features: [
        '500 Daily Omni Recon queries',
        'Direct DoH & crt.sh passive extraction',
        'Cross-platform handle footprinting',
        'Standard JSON dossier exports'
      ]
    },
    {
      id: 'analyst',
      title: 'ANALYST SYNDICATE',
      price: '€49',
      period: '/ month',
      popular: true,
      desc: 'Uncapped multi-vector correlation and custom module docking.',
      features: [
        'Unlimited Daily Recon queries',
        'Custom CSINT / OSINT Module Docking',
        'Full CT Certificate history & SAN dumps',
        'Blockchain transaction graphing & EVM trace',
        'Priority low-latency node routing'
      ]
    },
    {
      id: 'enterprise',
      title: 'INFRASTRUCTURE CLUSTER',
      price: '€99',
      period: '/ month',
      desc: 'Dedicated private sensor instance with zero rate-limits.',
      features: [
        'Self-hosted standalone relay script',
        'Automated darkweb & leak feed scrapers',
        'Custom database parser integration',
        'Direct raw WebSocket telemetry stream'
      ]
    }
  ];

  return (
    <div className="w-full max-w-4xl mx-auto px-4 pt-16 pb-28 font-mono">
      {/* Header */}
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] text-zinc-400 uppercase tracking-widest mb-3">
          <KeyRound className="w-3 h-3 text-white" />
          <span>Encrypted Node Licensing</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          Access Tiers
        </h2>
        <p className="text-zinc-500 text-xs mt-2 max-w-md mx-auto">
          Private node keys for unlimited passive queries, custom scrapers and dossier generation.
        </p>
      </div>

      {/* 3 Modern Minimalist Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
        {tiers.map((t) => {
          const isSelected = selectedTier === t.id;
          return (
            <div
              key={t.id}
              onClick={() => setSelectedTier(t.id)}
              className={`relative p-6 rounded-2xl cursor-pointer transition-all duration-200 border flex flex-col justify-between ${
                isSelected
                  ? 'bg-zinc-950 border-white shadow-[0_0_25px_rgba(255,255,255,0.1)] scale-[1.02]'
                  : 'bg-zinc-950/70 border-white/10 hover:border-white/30 text-zinc-400'
              }`}
            >
              {t.popular && (
                <span className="absolute -top-2.5 right-6 px-2.5 py-0.5 rounded-full text-[9px] font-bold uppercase bg-white text-black shadow-sm">
                  RECOMMENDED
                </span>
              )}

              <div>
                <span className="text-[11px] font-bold tracking-wider text-zinc-400 block mb-2">
                  {t.title}
                </span>

                <div className="flex items-baseline gap-1 mb-2">
                  <span className="text-3xl font-extrabold text-white">{t.price}</span>
                  <span className="text-xs text-zinc-500">{t.period}</span>
                </div>

                <p className="text-[11px] text-zinc-400 leading-relaxed mb-6">
                  {t.desc}
                </p>

                <div className="space-y-2 border-t border-white/5 pt-4 text-[11px]">
                  {t.features.map((f, fIdx) => (
                    <div key={fIdx} className="flex items-start gap-2 text-zinc-300">
                      <Check className="w-3 h-3 text-white shrink-0 mt-0.5" />
                      <span>{f}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-6">
                <button
                  type="button"
                  className={`w-full py-2.5 rounded-xl text-xs font-bold transition-all ${
                    isSelected
                      ? 'bg-white text-black hover:bg-zinc-200 shadow-[0_0_15px_rgba(255,255,255,0.2)]'
                      : 'bg-white/5 text-zinc-400 hover:text-white border border-white/10'
                  }`}
                >
                  {isSelected ? 'Selected Node' : 'Select'}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Checkout Box */}
      <div className="max-w-xl mx-auto p-5 rounded-2xl bg-zinc-950 border border-white/10 text-xs space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-white/10">
          <span className="text-white font-bold">CRYPTO CHECKOUT SETTLEMENT</span>
          <span className="text-zinc-500 text-[10px]">ESCROW VERIFIED</span>
        </div>

        <div>
          <label className="block text-[10px] text-zinc-400 mb-1">SELECT SETTLEMENT CURRENCY</label>
          <select
            value={cryptoCurrency}
            onChange={(e) => setCryptoCurrency(e.target.value)}
            className="w-full px-3 py-2 rounded-xl bg-black border border-white/10 text-white text-xs focus:outline-none"
          >
            <option value="Monero (XMR)">Monero (XMR) &mdash; Private & Untraceable</option>
            <option value="Bitcoin (BTC)">Bitcoin (BTC)</option>
            <option value="Ethereum (ETH)">Ethereum (ETH)</option>
            <option value="USDT (TRC20 / ERC20)">Tether USDT</option>
            <option value="Solana (SOL)">Solana (SOL)</option>
          </select>
        </div>

        <div>
          <label className="block text-[10px] text-zinc-400 mb-1">INVITATION / PROMO KEY</label>
          <input
            type="text"
            value={promoCode}
            onChange={(e) => setPromoCode(e.target.value)}
            placeholder="OPERATOR-INVITE-XXXX"
            className="w-full px-3 py-2 rounded-xl bg-black border border-white/10 text-white text-xs placeholder-zinc-700 focus:outline-none uppercase"
          />
        </div>

        <button
          onClick={() => {
            setInvoking(true);
            setTimeout(() => setInvoking(false), 2500);
          }}
          className="w-full py-3 rounded-xl text-xs font-bold bg-white text-black hover:bg-zinc-200 transition-all active:scale-95 shadow-[0_0_15px_rgba(255,255,255,0.2)]"
        >
          {invoking ? 'Generating Disposable Address...' : 'Generate Node License Key'}
        </button>

        <div className="text-center text-[10px] text-zinc-600 pt-1">
          Zero logs stored. Instant activation upon transaction broadcast.
        </div>
      </div>
    </div>
  );
}
