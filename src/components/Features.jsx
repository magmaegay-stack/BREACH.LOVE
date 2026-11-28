import React from 'react';
import { Eye, Shield, Cpu, Activity, Share2, Layers, Search, CornerDownRight, CheckCircle2 } from 'lucide-react';

export default function Features({ onNavigateTab, setActiveView }) {
  const cards = [
    {
      title: 'Project-Based Investigation Hub',
      subtitle: 'Organize work into isolated cases, trace leads from domain to registrar to identity, and preserve forensic breadcrumbs.',
      tag: 'Forensic Case Management',
      metrics: 'Correlates 7 Observables / sec',
      icon: Layers,
      preview: [
        { label: 'Observable', value: '104.21.56.241 (Cloudflare)' },
        { label: 'Autonomous System', value: 'AS13335 CLOUDFLARENET' },
        { label: 'Certificate SAN', value: '24 Valid Subdomains' },
        { label: 'Security Score', value: '95/100 (HSTS + CSP Active)' }
      ]
    },
    {
      title: 'Zero-Touch Passive Enumeration',
      subtitle: 'Extract intelligence without directly packet-probing targets. Leveraging public Certificate Transparency logs and DoH.',
      tag: 'Undetected Recon',
      metrics: '100% Out-of-Band',
      icon: Eye,
      preview: [
        { label: 'crt.sh CT Logs', value: '2,490+ Certs Processed' },
        { label: 'DoH 1.1.1.1', value: 'Encrypted JSON Responses' },
        { label: 'URLhaus Abuse', value: 'Real-Time Malware Check' },
        { label: 'Gravatar Hash', value: 'Cross-Account Attribution' }
      ]
    },
    {
      title: 'Modular CSINT Architecture',
      subtitle: 'Tailored for custom breach modules and private scrapers. Register your own custom endpoints or drop in script logic.',
      tag: 'Dynamic Extensibility',
      metrics: 'Custom Modules Enabled',
      icon: Cpu,
      preview: [
        { label: 'Module Registry', value: 'REST + Webhook Ready' },
        { label: 'Data Dumps', value: 'Custom Parser Support' },
        { label: 'Export Engine', value: 'JSON, Markdown, Dossier' },
        { label: 'Status', value: 'Hot-Reloading Active' }
      ]
    }
  ];

  return (
    <section className="relative z-10 max-w-6xl mx-auto px-4 py-24">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mb-4">
          Built for real investigation workflows
        </h2>
        <p className="text-zinc-400 text-sm sm:text-base">
          Every feature is engineered to move you from isolated signals to actionable intelligence faster.
        </p>
      </div>

      {/* 3 Main Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-24">
        {cards.map((c, i) => {
          const Icon = c.icon;
          return (
            <div
              key={i}
              className="group relative rounded-2xl p-6 bg-zinc-950/70 border border-white/10 hover:border-white/25 transition-all duration-300 hover:shadow-[0_8px_30px_rgba(255,255,255,0.05)] backdrop-blur-xl flex flex-col justify-between"
            >
              {/* Subtle top sheen */}
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>

              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white group-hover:scale-105 transition-transform">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded-full bg-white/10 text-zinc-300 border border-white/10">
                    {c.tag}
                  </span>
                </div>

                <h3 className="text-lg font-semibold text-white mb-2">{c.title}</h3>
                <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed mb-6">
                  {c.subtitle}
                </p>
              </div>

              {/* Minimal preview console box inside card */}
              <div className="p-3.5 rounded-xl bg-black/60 border border-white/5 font-mono text-[11px] space-y-1.5">
                <div className="flex items-center justify-between text-zinc-500 pb-1 border-b border-white/5 text-[10px]">
                  <span>TELEMETRY SNIPPET</span>
                  <span className="text-emerald-400 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span> LIVE
                  </span>
                </div>
                {c.preview.map((row, rIdx) => (
                  <div key={rIdx} className="flex justify-between items-center text-zinc-300">
                    <span className="text-zinc-500">{row.label}:</span>
                    <span className="text-zinc-200 truncate ml-2 font-medium">{row.value}</span>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Secondary Row: The 3 Pillars */}
      <div className="rounded-3xl p-8 sm:p-12 bg-zinc-950/40 border border-white/10 backdrop-blur-md relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl pointer-events-none"></div>

        <div className="text-center max-w-2xl mx-auto mb-12">
          <h3 className="text-2xl sm:text-3xl font-bold text-white mb-3">
            OSINT turns public noise into high-value context.
          </h3>
          <p className="text-zinc-400 text-xs sm:text-sm">
            A single raw observable is only the starting point. breach.love links the clues and maintains the forensic chain.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-white/15 transition-colors">
            <div className="w-8 h-8 rounded-lg bg-white/10 text-white flex items-center justify-center mb-3">
              <Search className="w-4 h-4" />
            </div>
            <h4 className="text-sm font-semibold text-white mb-1.5">1. Follow the signal</h4>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Start from any loose indicator: an IP address, email, social alias, DNS record, or crypto wallet.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-white/15 transition-colors">
            <div className="w-8 h-8 rounded-lg bg-white/10 text-white flex items-center justify-center mb-3">
              <Share2 className="w-4 h-4" />
            </div>
            <h4 className="text-sm font-semibold text-white mb-1.5">2. Build the context</h4>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Automatically pivot across passive CT logs, MX providers, social footprinting, and security posture.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-white/15 transition-colors">
            <div className="w-8 h-8 rounded-lg bg-white/10 text-white flex items-center justify-center mb-3">
              <CheckCircle2 className="w-4 h-4" />
            </div>
            <h4 className="text-sm font-semibold text-white mb-1.5">3. Keep the thread</h4>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Maintain case logs, export structured dossiers in Markdown or JSON, and inject custom intelligence modules.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
