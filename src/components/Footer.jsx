import React from 'react';
import { Shield, Heart } from 'lucide-react';

export default function Footer({ onNavigateTab, setActiveView }) {
  return (
    <footer className="relative z-10 border-t border-white/10 bg-black/80 backdrop-blur-md pt-16 pb-12 text-xs text-zinc-500">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
          {/* Brand col */}
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-6 h-6 rounded-full bg-white text-black font-black text-[10px] flex items-center justify-center">
                BL
              </div>
              <span className="text-white font-semibold text-sm tracking-tight">breach.love</span>
            </div>
            <p className="text-zinc-400 text-xs max-w-sm mb-4 leading-relaxed">
              Enterprise-grade open source intelligence and cyber threat attribution for forensic security teams worldwide.
            </p>
            <div className="flex items-center gap-2 text-[11px] font-mono text-zinc-400">
              <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
              <span>ALL ENGINES OPERATIONAL (100% PASSIVE)</span>
            </div>
          </div>

          {/* Col 1 */}
          <div>
            <h4 className="text-white font-semibold mb-3 text-xs uppercase tracking-wider">Engines</h4>
            <ul className="space-y-2">
              <li><button onClick={() => { setActiveView('dashboard'); onNavigateTab('search'); }} className="hover:text-white transition-colors">DoH Resolver</button></li>
              <li><button onClick={() => { setActiveView('dashboard'); onNavigateTab('search'); }} className="hover:text-white transition-colors">CT Logs Discovery</button></li>
              <li><button onClick={() => { setActiveView('dashboard'); onNavigateTab('search'); }} className="hover:text-white transition-colors">IP & ASN Geolocation</button></li>
              <li><button onClick={() => { setActiveView('dashboard'); onNavigateTab('search'); }} className="hover:text-white transition-colors">Identity Footprint</button></li>
            </ul>
          </div>

          {/* Col 2 */}
          <div>
            <h4 className="text-white font-semibold mb-3 text-xs uppercase tracking-wider">Platform</h4>
            <ul className="space-y-2">
              <li><button onClick={() => { setActiveView('dashboard'); onNavigateTab('modules'); }} className="hover:text-white transition-colors">Module Matrix</button></li>
              <li><button onClick={() => { setActiveView('dashboard'); onNavigateTab('graph'); }} className="hover:text-white transition-colors">Link Graph</button></li>
              <li><button onClick={() => { setActiveView('dashboard'); onNavigateTab('logs'); }} className="hover:text-white transition-colors">Audit Trail</button></li>
              <li><a href="#faq" className="hover:text-white transition-colors">Documentation</a></li>
            </ul>
          </div>

          {/* Col 3 */}
          <div>
            <h4 className="text-white font-semibold mb-3 text-xs uppercase tracking-wider">Security</h4>
            <ul className="space-y-2">
              <li className="text-zinc-500">Zero Retention Policy</li>
              <li className="text-zinc-500">Encrypted Transport</li>
              <li className="text-zinc-500">Passive Out-of-Band</li>
              <li className="text-zinc-500">Client-Side Export</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-mono text-zinc-600">
          <div>
            &copy; {new Date().getFullYear()} breach.love &middot; All rights reserved. Built for security researchers.
          </div>
          <div className="flex items-center gap-1 text-zinc-500">
            <span>Powered by open intelligence & forensic telemetry</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
