import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export default function Faq() {
  const [openIdx, setOpenIdx] = useState(0);

  const faqs = [
    {
      q: 'What is breach.love?',
      a: 'breach.love is a minimalist, high-speed OSINT (Open Source Intelligence) and CSINT platform designed for forensic researchers, security analysts, and investigators. It bridges open Certificate Transparency logs, DoH resolvers, identity footprints, and threat databases in real time.'
    },
    {
      q: 'Is it completely legal and passive to use?',
      a: 'Yes. All primary reconnaissance modules query public third-party mirrors, CT logs (crt.sh), public DoH providers (Cloudflare 1.1.1.1), and public threat indicators. Your client never sends intrusive exploit packets to the target origin.'
    },
    {
      q: 'Which free APIs and data sources are connected?',
      a: 'breach.love comes pre-configured with Cloudflare 1.1.1.1 (DNS over HTTPS), crt.sh (Sectigo Certificate Transparency), ipwho.is (IP/ASN/Geo), Abuse.ch URLhaus (Malware threat feeds), Gravatar MD5 profile hashes, Blockchain.info (BTC ledger telemetry), and direct public platform verification for GitHub, Reddit, and Telegram.'
    },
    {
      q: 'Can I add my own custom breach modules or databases?',
      a: 'Absolutely. The platform features an extensible Module Matrix architecture. You can click "Dock Custom Module" in the dashboard to register your own custom API endpoints, local database parsers, or scraper scripts without restarting the core platform.'
    },
    {
      q: 'How can I export my findings?',
      a: 'Every investigation can be exported instantly with one click using the "Export Dossier" button into formatted, structured JSON or forensic case reports.'
    }
  ];

  return (
    <section id="faq" className="relative z-10 max-w-4xl mx-auto px-4 py-24">
      <div className="text-center mb-16">
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-3">
          Common Questions
        </h2>
        <p className="text-zinc-400 text-sm">
          Everything you need to know about breach.love and its open intelligence pipeline.
        </p>
      </div>

      <div className="rounded-2xl p-6 bg-zinc-950/70 border border-white/10 backdrop-blur-xl shadow-2xl divide-y divide-white/5">
        {faqs.map((faq, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div key={idx} className="py-4 first:pt-0 last:pb-0">
              <button
                onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                className="flex items-center justify-between w-full text-left py-2 text-white font-medium text-sm sm:text-base hover:text-zinc-200 transition-colors"
              >
                <span>{faq.q}</span>
                <ChevronDown
                  className={`w-4 h-4 text-zinc-400 transition-transform duration-200 shrink-0 ml-4 ${
                    isOpen ? 'rotate-180 text-white' : ''
                  }`}
                />
              </button>

              {isOpen && (
                <div className="pt-2 pb-1 text-xs sm:text-sm text-zinc-400 leading-relaxed font-normal animate-fadeIn">
                  {faq.a}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
