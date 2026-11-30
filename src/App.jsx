import React, { useState } from 'react';
import { 
  Terminal, 
  Code2, 
  ExternalLink, 
  Check, 
  Copy, 
  Bot, 
  Globe, 
  Layers, 
  Sparkles, 
  Zap, 
  Cpu, 
  Shield, 
  MessageSquare, 
  Send,
  ChevronRight,
  ArrowUpRight
} from 'lucide-react';

export default function App() {
  const [copiedText, setCopiedText] = useState(null);
  const [activeTab, setActiveTab] = useState('all');

  const copyToClipboard = (text, key) => {
    navigator.clipboard.writeText(text);
    setCopiedText(key);
    setTimeout(() => setCopiedText(null), 2000);
  };

  const techStack = [
    { name: 'JavaScript', color: 'from-amber-400/20 to-yellow-500/20 text-yellow-400 border-yellow-500/30' },
    { name: 'Python', color: 'from-blue-400/20 to-cyan-500/20 text-blue-400 border-blue-500/30' },
    { name: 'React', color: 'from-cyan-400/20 to-blue-500/20 text-cyan-400 border-cyan-500/30' },
    { name: 'Vite', color: 'from-purple-400/20 to-indigo-500/20 text-purple-400 border-purple-500/30' },
    { name: 'HTML5 & CSS3', color: 'from-orange-400/20 to-rose-500/20 text-orange-400 border-orange-500/30' },
    { name: 'Tailwind CSS', color: 'from-teal-400/20 to-emerald-500/20 text-teal-400 border-teal-500/30' },
    { name: 'Node.js', color: 'from-emerald-400/20 to-green-500/20 text-emerald-400 border-emerald-500/30' },
    { name: 'Discord.py / Discord.js', color: 'from-indigo-400/20 to-violet-500/20 text-indigo-400 border-indigo-500/30' },
    { name: 'Express / REST APIs', color: 'from-zinc-400/20 to-zinc-500/20 text-zinc-300 border-zinc-500/30' }
  ];

  const workExperience = [
    {
      role: 'Lead Full-Stack Developer & Founder',
      company: 'Breach Labs',
      badge: 'Active',
      period: '2024 — Present',
      desc: 'Building high-performance web applications, custom microservices, automated Discord bots, and secure web architectures for global users and clients.',
      tags: ['React', 'Node.js', 'Python', 'Tailwind', 'REST APIs'],
      icon: Layers,
      color: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
    },
    {
      role: 'Bot Engineer & Backend Developer',
      company: 'Discord Automations & Systems',
      badge: 'Commissioned',
      period: '2024 — Present',
      desc: 'Architected advanced Discord bots featuring ticketing engines, automated moderation, database persistence, crypto payments, and role management.',
      tags: ['Discord.py', 'Discord.js', 'SQLite/Postgres', 'Webhooks'],
      icon: Bot,
      color: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20'
    },
    {
      role: 'Frontend UI/UX Specialist',
      company: 'Modern Web Production',
      badge: 'Shipped',
      period: '2023 — 2024',
      desc: 'Crafted sleek, responsive, hyper-minimalist user interfaces and landing pages focusing on high conversion, 60fps animations, and snappy UX.',
      tags: ['HTML5/CSS', 'JavaScript', 'Vite', 'Responsive Design'],
      icon: Globe,
      color: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20'
    }
  ];

  const pricingServices = [
    {
      title: 'Sito Web Statico',
      tech: 'HTML5 + CSS3 + JavaScript',
      price: '15€ — 25€',
      delivery: '1-2 giorni',
      badge: 'Starter',
      popular: false,
      desc: 'Landing page ultra-veloce, responsive e minimale. Ottimizzata per SEO, caricamento istantaneo e stile moderno.',
      features: [
        'Design responsive 100% (Mobile, Tablet, Desktop)',
        'Codice pulito, leggero e commentato',
        'Animazioni fluide e micro-interazioni',
        'Hosting setup gratuito (Vercel / GitHub Pages / Netlify)',
        'Form contatti o reindirizzamento social'
      ],
      icon: Globe,
      accent: 'border-zinc-800 hover:border-zinc-700'
    },
    {
      title: 'Sito Web React + Vite',
      tech: 'React 19 + Vite + Tailwind CSS',
      price: '40€ — 60€',
      delivery: '2-4 giorni',
      badge: 'Popolare',
      popular: true,
      desc: 'Single Page Application (SPA) moderna, reattiva e scalabile. Componenti dinamici, dark mode e performance di alto livello.',
      features: [
        'Architettura a componenti React modulare',
        'Stile su misura con Tailwind CSS',
        'Routing multi-pagina / sezioni dinamiche',
        'Integrazione API esterne o database lightweight',
        'Supporto deploy rapido su Render o Vercel'
      ],
      icon: Sparkles,
      accent: 'border-cyan-500/40 shadow-lg shadow-cyan-950/20 hover:border-cyan-400/70'
    },
    {
      title: 'Bot Discord Personalizzato',
      tech: 'Python (Discord.py) o Node (Discord.js)',
      price: '20€ — 50€',
      delivery: '1-3 giorni',
      badge: 'Custom Bot',
      popular: false,
      desc: 'Bot avanzato su misura per il tuo server Discord. Dai comandi di moderazione a sistemi di economia, ticket o verifiche.',
      features: [
        'Slash commands (/) moderni con bottoni e modali',
        'Sistemi di ticket, ruoli automatici o verifica',
        'Integrazione Webhook, logging e database',
        'Setup 24/7 su VPS o hosting dedicato',
        'Codice sorgente completo e documentazione inclusa'
      ],
      icon: Bot,
      accent: 'border-indigo-500/30 hover:border-indigo-400/60'
    },
    {
      title: 'Applicazione Web Completa',
      tech: 'Full Stack (Frontend React + Backend Node/Python)',
      price: '80€ — 120€',
      delivery: '4-7 giorni',
      badge: 'Full Stack',
      popular: false,
      desc: 'Applicazione completa con backend dedicato, autenticazione utenti, database relazionale, API REST protette e dashboard interattiva.',
      features: [
        'Backend sicuro Express / FastAPI con routing API',
        'Database integrato (PostgreSQL, SQLite o MongoDB)',
        'Autenticazione utenti (JWT, Sessioni o OAuth Discord)',
        'Dashboard pannello di amministrazione',
        'Configurazione server di produzione e certificati SSL'
      ],
      icon: Cpu,
      accent: 'border-emerald-500/30 hover:border-emerald-400/60'
    },
    {
      title: 'Bundle: Applicazione + Sito Web',
      tech: 'Sito Vetrina + Piattaforma Web + Bot / API',
      price: '130€ — 180€',
      delivery: '7-12 giorni',
      badge: 'All-in-One Pro',
      popular: false,
      desc: 'La soluzione completa all-in-one: sito vetrina ad alto impatto per il brand, piattaforma applicativa interna e automazioni.',
      features: [
        'Landing page promozionale ad alta conversione',
        'Piattaforma web completa con account e pagamenti',
        'Bot Discord o Telegram collegato per notifiche live',
        'Supporto prioritario, manutenzione e aggiornamenti 30gg',
        'Deploy chiavi in mano su infrastruttura cloud'
      ],
      icon: Zap,
      accent: 'border-purple-500/30 hover:border-purple-400/60'
    }
  ];

  const projects = [
    {
      id: 1,
      title: 'E-Z Hosting Platform',
      category: 'Web App',
      desc: 'High-speed media sharing and file hosting platform with instant preview, custom subdomains and fast edge delivery.',
      image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1000&auto=format&fit=crop',
      tags: ['React', 'Node.js', 'Storage API'],
      liveUrl: 'https://breach.love'
    },
    {
      id: 2,
      title: 'The One Client UI',
      category: 'Dashboard',
      desc: 'Dark theme desktop control client with telemetry metrics, module toggles, low-latency state and reactive cards.',
      image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=1000&auto=format&fit=crop',
      tags: ['Vite', 'Tailwind', 'Realtime'],
      liveUrl: 'https://breach.love'
    },
    {
      id: 3,
      title: 'Void Node Core',
      category: 'Game / System',
      desc: 'Retro-modern distributed node manager and telemetry viewer designed for high throughput systems.',
      image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=1000&auto=format&fit=crop',
      tags: ['Python', 'WebSockets', 'Telemetry'],
      liveUrl: 'https://breach.love'
    },
    {
      id: 4,
      title: 'Out.so Content Engine',
      category: 'Website',
      desc: 'Modern typography-heavy content curation engine with slick animations, text highlight states and clean UI.',
      image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=1000&auto=format&fit=crop',
      tags: ['HTML5', 'CSS', 'JavaScript'],
      liveUrl: 'https://breach.love'
    },
    {
      id: 5,
      title: 'Lilith Hypixel & Game Overlay',
      category: 'Tool & Bot',
      desc: 'Automated stat lookup, game overlay telemetry and proxy integration for competitive gaming players.',
      image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=1000&auto=format&fit=crop',
      tags: ['Discord.py', 'Game APIs', 'Proxy'],
      liveUrl: 'https://breach.love'
    },
    {
      id: 6,
      title: 'Breach Security Dashboard',
      category: 'Security',
      desc: 'Comprehensive threat analytics suite, audit trail logging, and interactive graph exploration platform.',
      image: 'https://images.unsplash.com/photo-1510519138171-cbe65663116d?q=80&w=1000&auto=format&fit=crop',
      tags: ['React', 'Express', 'JWT'],
      liveUrl: 'https://breach.love'
    }
  ];

  return (
    <div className="min-h-screen bg-[#070709] text-zinc-200 antialiased selection:bg-white selection:text-black">
      {/* Subtle background glow effects */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-cyan-900/15 rounded-full blur-[128px]" />
        <div className="absolute top-1/3 -right-40 w-96 h-96 bg-purple-900/10 rounded-full blur-[140px]" />
        <div className="absolute -bottom-40 left-1/3 w-96 h-96 bg-emerald-900/10 rounded-full blur-[128px]" />
      </div>

      {/* Main container: 2-column layout matching Aiden's portfolio reference on desktop */}
      <main className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 py-10 md:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* ================= LEFT COLUMN: BIO, TECH, EXPERIENCE, PRICING ================= */}
          <section className="lg:col-span-6 flex flex-col space-y-12">
            
            {/* Hero Header */}
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-zinc-900/80 border border-zinc-800 text-xs font-mono text-zinc-400 backdrop-blur-md">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>Available for commissions & freelance</span>
              </div>

              <div className="space-y-3">
                <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white font-sans">
                  Hey, I'm <span className="bg-gradient-to-r from-white via-zinc-200 to-zinc-400 bg-clip-text text-transparent">breach</span>
                </h1>
                <p className="text-lg sm:text-xl text-zinc-400 leading-relaxed font-normal">
                  I'm a <span className="text-white font-medium">16-year-old Full Stack Developer</span>. 
                  Passionate about crafting fast web applications, automated Discord bots, and responsive modern websites with clean, maintainable architecture.
                </p>
              </div>

              <p className="text-sm text-zinc-400 leading-relaxed">
                Whether it's building a pixel-perfect landing page from scratch, orchestrating complex backend microservices, or developing robust Discord bots, I push clean, high-performance code straight to production.
              </p>

              {/* Social and Contact Icon Badges */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="https://github.com/magmaegay-stack/BREACH.LOVE"
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center gap-2 px-3.5 py-2 rounded-xl bg-zinc-900/90 hover:bg-zinc-800 border border-zinc-800/80 hover:border-zinc-700 text-xs font-mono text-zinc-300 transition-all duration-200 hover:-translate-y-0.5"
                  title="GitHub"
                >
                  <svg className="w-4 h-4 text-zinc-400 group-hover:text-white transition-colors fill-current" viewBox="0 0 24 24">
                    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                  </svg>
                  <span>GitHub</span>
                </a>

                <a
                  href="https://t.me/breachlovee"
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center gap-2 px-3.5 py-2 rounded-xl bg-zinc-900/90 hover:bg-zinc-800 border border-zinc-800/80 hover:border-zinc-700 text-xs font-mono text-zinc-300 transition-all duration-200 hover:-translate-y-0.5"
                  title="Telegram"
                >
                  <Send className="w-4 h-4 text-cyan-400 group-hover:text-cyan-300 transition-colors" />
                  <span>t.me/breachlovee</span>
                </a>

                <a
                  href="https://discord.gg/W79YxXuPV"
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center gap-2 px-3.5 py-2 rounded-xl bg-zinc-900/90 hover:bg-zinc-800 border border-zinc-800/80 hover:border-zinc-700 text-xs font-mono text-zinc-300 transition-all duration-200 hover:-translate-y-0.5"
                  title="Discord Server"
                >
                  <MessageSquare className="w-4 h-4 text-indigo-400 group-hover:text-indigo-300 transition-colors" />
                  <span>Discord Server</span>
                </a>

                <button
                  onClick={() => copyToClipboard('fp.m', 'discord-id')}
                  className="group flex items-center gap-2 px-3.5 py-2 rounded-xl bg-zinc-900/90 hover:bg-zinc-800 border border-zinc-800/80 hover:border-zinc-700 text-xs font-mono text-zinc-300 transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
                  title="Discord Username: fp.m"
                >
                  <span className="font-semibold text-indigo-400">@</span>
                  <span>fp.m</span>
                  {copiedText === 'discord-id' ? (
                    <Check className="w-3.5 h-3.5 text-emerald-400 ml-1" />
                  ) : (
                    <Copy className="w-3.5 h-3.5 text-zinc-500 group-hover:text-zinc-300 ml-1" />
                  )}
                </button>
              </div>
            </div>

            {/* Skills & Technologies */}
            <div className="space-y-4">
              <h2 className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
                <Code2 className="w-5 h-5 text-cyan-400" />
                <span>Languages & Technologies</span>
              </h2>
              <div className="flex flex-wrap gap-2">
                {techStack.map((tech) => (
                  <span
                    key={tech.name}
                    className={`px-3 py-1.5 rounded-lg text-xs font-mono font-medium border bg-gradient-to-r ${tech.color} backdrop-blur-sm transition-transform duration-150 hover:scale-105`}
                  >
                    {tech.name}
                  </span>
                ))}
              </div>
            </div>

            {/* Work Experience */}
            <div className="space-y-5">
              <h2 className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
                <Layers className="w-5 h-5 text-emerald-400" />
                <span>Work Experience & Roles</span>
              </h2>
              <div className="space-y-4">
                {workExperience.map((job, idx) => {
                  const Icon = job.icon;
                  return (
                    <div
                      key={idx}
                      className="group p-5 rounded-2xl bg-zinc-900/50 hover:bg-zinc-900/80 border border-zinc-800/70 hover:border-zinc-700/80 transition-all duration-200"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-center gap-3">
                          <div className={`p-2.5 rounded-xl border ${job.color}`}>
                            <Icon className="w-5 h-5" />
                          </div>
                          <div>
                            <h3 className="text-sm font-semibold text-white group-hover:text-cyan-300 transition-colors">
                              {job.company}
                            </h3>
                            <p className="text-xs text-zinc-400">{job.role}</p>
                          </div>
                        </div>
                        <div className="flex flex-col items-end">
                          <span className="text-[11px] font-mono text-zinc-500">{job.period}</span>
                          <span className="text-[10px] font-mono px-2 py-0.5 mt-1 rounded bg-zinc-800 text-zinc-400 border border-zinc-700/50">
                            {job.badge}
                          </span>
                        </div>
                      </div>
                      <p className="mt-3 text-xs text-zinc-400 leading-relaxed font-sans">
                        {job.desc}
                      </p>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {job.tags.map((t) => (
                          <span
                            key={t}
                            className="px-2 py-0.5 rounded text-[11px] font-mono bg-zinc-800/70 text-zinc-400 border border-zinc-800"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Commission Pricing / Servizi e Prezzi */}
            <div className="space-y-5 pt-2" id="pricing">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-amber-400" />
                    <span>Listino Prezzi & Commissioni</span>
                  </h2>
                  <p className="text-xs text-zinc-400 mt-1">
                    Prezzi trasparenti e competitivi. Pagamenti accettati via Crypto (LTC, BTC, SOL) o PayPal.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4">
                {pricingServices.map((service, idx) => {
                  const Icon = service.icon;
                  return (
                    <div
                      key={idx}
                      className={`relative p-5 rounded-2xl bg-zinc-900/60 border ${service.accent} backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5`}
                    >
                      {service.popular && (
                        <div className="absolute -top-3 right-5 px-2.5 py-0.5 rounded-full bg-cyan-500 text-[10px] font-mono font-bold text-black uppercase tracking-wider shadow-sm">
                          Consigliato
                        </div>
                      )}

                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-center gap-3">
                          <div className="p-2.5 rounded-xl bg-zinc-800/80 border border-zinc-700 text-zinc-200">
                            <Icon className="w-5 h-5" />
                          </div>
                          <div>
                            <h3 className="text-base font-bold text-white">{service.title}</h3>
                            <p className="text-xs font-mono text-zinc-400">{service.tech}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-lg font-mono font-extrabold text-white">
                            {service.price}
                          </div>
                          <span className="text-[11px] font-mono text-zinc-500">
                            {service.delivery}
                          </span>
                        </div>
                      </div>

                      <p className="mt-3 text-xs text-zinc-400 leading-relaxed font-sans">
                        {service.desc}
                      </p>

                      <div className="mt-4 pt-3 border-t border-zinc-800/60 space-y-1.5">
                        {service.features.map((feat, fIdx) => (
                          <div key={fIdx} className="flex items-center gap-2 text-xs text-zinc-300">
                            <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                            <span>{feat}</span>
                          </div>
                        ))}
                      </div>

                      <div className="mt-4 flex items-center justify-between pt-2">
                        <span className="text-[11px] font-mono text-zinc-500">
                          ID: <span className="text-zinc-400">breach-pkg-{idx + 1}</span>
                        </span>
                        <a
                          href="https://t.me/breachlovee"
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-100 hover:bg-white text-zinc-950 text-xs font-semibold transition-colors"
                        >
                          <span>Ordina su Telegram</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Payment & Contact Details Footer Card */}
            <div className="p-6 rounded-2xl bg-zinc-900/40 border border-zinc-800/80 space-y-4">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Shield className="w-4 h-4 text-emerald-400" />
                <span>Metodi di Pagamento Accettati</span>
              </h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Tutti i pagamenti possono essere inviati in modo sicuro e immediato. Per procedere o richiedere un preventivo su misura contattami su Telegram o Discord:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono">
                <div className="p-3 rounded-xl bg-black/60 border border-zinc-800/80">
                  <div className="text-zinc-500 text-[10px] uppercase">Telegram Diretto</div>
                  <a href="https://t.me/breachlovee" target="_blank" rel="noreferrer" className="text-cyan-400 hover:underline">
                    t.me/breachlovee
                  </a>
                </div>
                <div className="p-3 rounded-xl bg-black/60 border border-zinc-800/80">
                  <div className="text-zinc-500 text-[10px] uppercase">Discord Tag</div>
                  <div className="text-indigo-400 font-bold">fp.m</div>
                </div>
              </div>
            </div>

          </section>

          {/* ================= RIGHT COLUMN: WORK GALLERY & PROJECT SHOWCASE ================= */}
          <section className="lg:col-span-6 space-y-6">
            <div className="flex items-center justify-between pb-2 border-b border-zinc-800/60">
              <div>
                <h2 className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
                  <Globe className="w-5 h-5 text-cyan-400" />
                  <span>Featured Projects & Showcase</span>
                </h2>
                <p className="text-xs text-zinc-400 mt-0.5">
                  Una selezione di mockup, interfacce web e sistemi realizzati.
                </p>
              </div>
              <span className="text-xs font-mono text-zinc-500">6 Projects</span>
            </div>

            {/* Project Cards Grid (2-column inside the right pane, matching the screenshot style) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {projects.map((project) => (
                <div
                  key={project.id}
                  className="group relative rounded-2xl bg-zinc-900/60 border border-zinc-800/80 hover:border-zinc-700/80 overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/60"
                >
                  {/* Mockup Preview Area */}
                  <div className="relative aspect-video w-full overflow-hidden bg-zinc-950">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover object-center filter brightness-90 group-hover:brightness-105 group-hover:scale-105 transition-all duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-80" />
                    
                    {/* Badge on Image */}
                    <div className="absolute top-3 left-3 px-2 py-0.5 rounded-md bg-black/70 border border-zinc-800/80 text-[10px] font-mono text-zinc-300 backdrop-blur-md">
                      {project.category}
                    </div>

                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="absolute top-3 right-3 p-1.5 rounded-md bg-black/70 border border-zinc-800/80 text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors opacity-0 group-hover:opacity-100"
                      title="View preview"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>

                  {/* Content Info */}
                  <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                    <div>
                      <h3 className="text-sm font-bold text-white group-hover:text-cyan-300 transition-colors flex items-center justify-between">
                        <span>{project.title}</span>
                        <ChevronRight className="w-3.5 h-3.5 text-zinc-500 group-hover:text-cyan-400 group-hover:translate-x-0.5 transition-all" />
                      </h3>
                      <p className="mt-1.5 text-xs text-zinc-400 leading-relaxed font-sans line-clamp-2">
                        {project.desc}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-1.5 pt-2 border-t border-zinc-800/40">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 rounded text-[10px] font-mono bg-zinc-800/60 text-zinc-400 border border-zinc-800"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Interactive Terminal / Quick Contact Widget */}
            <div className="mt-8 p-6 rounded-2xl bg-black/90 border border-zinc-800/90 shadow-2xl relative overflow-hidden">
              <div className="flex items-center justify-between pb-3 border-b border-zinc-800/80">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                  <div className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                  <span className="ml-2 text-xs font-mono text-zinc-500">breach@portfolio:~</span>
                </div>
                <span className="text-[11px] font-mono text-emerald-400">ready</span>
              </div>

              <div className="mt-4 space-y-2 font-mono text-xs">
                <p className="text-zinc-500">
                  <span className="text-emerald-400">$</span> breach --info --role
                </p>
                <p className="text-zinc-300 pl-3">
                  Name: breach<br />
                  Age: 16<br />
                  Role: Full Stack Web Developer & Bot Engineer<br />
                  Specialties: React 19, Vite, Python, Tailwind, Discord APIs
                </p>

                <p className="text-zinc-500 pt-2">
                  <span className="text-emerald-400">$</span> breach --contact
                </p>
                <div className="pl-3 space-y-1 text-zinc-300">
                  <p>Telegram: <a href="https://t.me/breachlovee" target="_blank" rel="noreferrer" className="text-cyan-400 underline">t.me/breachlovee</a></p>
                  <p>Discord: <span className="text-indigo-400 font-bold">fp.m</span></p>
                  <p>Discord Server: <a href="https://discord.gg/W79YxXuPV" target="_blank" rel="noreferrer" className="text-indigo-400 underline">discord.gg/W79YxXuPV</a></p>
                </div>
              </div>
            </div>

          </section>

        </div>
      </main>

      {/* Global Minimal Footer */}
      <footer className="relative z-10 border-t border-zinc-900/80 py-8 text-center text-xs font-mono text-zinc-500">
        <div className="max-w-7xl mx-auto px-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} breach. All rights reserved.</p>
          <div className="flex items-center gap-4 text-zinc-400">
            <a href="https://t.me/breachlovee" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">Telegram</a>
            <span>•</span>
            <a href="https://discord.gg/W79YxXuPV" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">Discord Server</a>
            <span>•</span>
            <a href="https://github.com/magmaegay-stack/BREACH.LOVE" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">Source</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
