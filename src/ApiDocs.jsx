import React, { useState } from 'react';
import { Copy, Check, ArrowLeft, Terminal, Code2, Globe, Shield, Cpu } from 'lucide-react';

export default function ApiDocs({ onNavigate }) {
  const [copiedKey, setCopiedKey] = useState(null);
  const [selectedEndpoint, setSelectedEndpoint] = useState('Email');
  const [codeTab, setCodeTab] = useState('curl');

  const copyToClipboard = (text, key) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const endpoints = [
    {
      type: 'Email',
      desc: 'Infostealer logs, corporate compromise detection, and verified database breaches (Hudson Rock & LeakCheck public corpuses).',
      payload: { query: 'target@example.com', type: 'Email' },
      sampleResponse: {
        success: true,
        count: 2,
        records: [
          {
            source: 'STEALER_INFECTION_LOG_1',
            fields: [
              { key: 'email', val: 'target@example.com' },
              { key: 'computer_name', val: 'MSI (Evely)' },
              { key: 'operating_system', val: 'Windows 11 Home x64' },
              { key: 'malware', val: 'Infostealer' },
              { key: 'malware_path', val: 'C:\\Windows\\Microsoft.NET\\Framework\\v4.0.30319\\MSBuild.exe' },
              { key: 'credentials_stolen', val: '78 user credentials' },
              { key: 'corporate_services', val: '1 corporate logins' },
              { key: 'compromised_logins', val: 'w***@gmail.com, e***@hotmail.it, s***2' },
              { key: 'compromised_date', val: '2025-08-25T17:59:51.000Z' },
              { key: 'domain', val: 'infostealer_payload' }
            ]
          },
          {
            source: 'DATA_BREACH_DATABASES',
            fields: [
              { key: 'target', val: 'target@example.com' },
              { key: 'breach_count', val: '4 leaked databases confirmed' },
              { key: 'databases', val: 'Twitter.com · Shein.com · MyFitnessPal.com · Stealer Logs' },
              { key: 'threat_score', val: '82/100 High Risk' },
              { key: 'domain', val: 'example.com' }
            ]
          }
        ]
      }
    },
    {
      type: 'Discord ID',
      desc: 'Resolves snowflake IDs into account usernames, display names, millisecond-accurate creation timestamps, avatar URLs, and age.',
      payload: { query: '1356257028896591895', type: 'Discord ID' },
      sampleResponse: {
        success: true,
        count: 1,
        records: [
          {
            source: 'DISCORD_USER_TELEMETRY',
            fields: [
              { key: 'snowflake_id', val: '1356257028896591895' },
              { key: 'username', val: 'simovip12' },
              { key: 'display_name', val: 'أو سكيبيدي' },
              { key: 'account_age', val: '1y 8m (607 days)' },
              { key: 'created_', val: '2025-03-31 13:21:13 UTC' },
              { key: 'avatar_url', val: 'https://cdn.discordapp.com/avatars/1356257028896591895/e40f2839a78dccc3fbb3c8632ea90e38.png', isLink: true },
              { key: 'profile_url', val: 'https://discord.com/users/1356257028896591895', isLink: true },
              { key: 'is_bot', val: 'NO' },
              { key: 'domain', val: 'discord.com' }
            ]
          }
        ]
      }
    },
    {
      type: 'Phone',
      desc: 'Carrier detection, line type classification (mobile, fixed, VoIP), country routing, and Truecaller subscriber lookup.',
      payload: { query: '+393317370118', type: 'Phone' },
      sampleResponse: {
        success: true,
        count: 2,
        records: [
          {
            source: 'HLR_PHONE_INTELLIGENCE',
            fields: [
              { key: 'phone', val: '+393317370118' },
              { key: 'carrier', val: 'TIM' },
              { key: 'line_type', val: 'MOBILE' },
              { key: 'country_code', val: 'IT' },
              { key: 'national_format', val: '331 737 0118' },
              { key: 'international_format', val: '+39 331 737 0118' },
              { key: 'timezones', val: 'Europe/Rome, Europe/Vatican' },
              { key: 'status', val: 'CONFIRMED_E164_SUBSCRIBER' }
            ]
          },
          {
            source: 'TRUECALLER_REGISTRY',
            fields: [
              { key: 'phone', val: '+393317370118' },
              { key: 'operator', val: 'TIM' },
              { key: 'country', val: 'IT' },
              { key: 'line_type', val: 'mobile' }
            ]
          }
        ]
      }
    },
    {
      type: 'Username',
      desc: 'Live probe across verified platform APIs (GitHub, Roblox, Chess.com, Steam, Keybase, HackerNews, Reddit, Last.fm, Bluesky).',
      payload: { query: 'SimoVip12', type: 'Username' },
      sampleResponse: {
        success: true,
        count: 3,
        records: [
          {
            source: 'ROBLOX',
            fields: [
              { key: 'username', val: 'SimoVip12' },
              { key: 'user_id', val: '2595708411' },
              { key: 'status', val: 'VERIFIED_ACTIVE' },
              { key: 'created_', val: '2021-05-23' },
              { key: 'friends', val: '103' },
              { key: 'profile_url', val: 'https://www.roblox.com/users/2595708411/profile', isLink: true }
            ]
          },
          {
            source: 'GITHUB',
            fields: [
              { key: 'username', val: 'SimoVip12' },
              { key: 'created_', val: '2026-03-28' },
              { key: 'status', val: 'VERIFIED_ACTIVE' },
              { key: 'profile_url', val: 'https://github.com/SimoVip12', isLink: true }
            ]
          },
          {
            source: 'CHESS_COM',
            fields: [
              { key: 'username', val: 'simovip12' },
              { key: 'created_', val: '2023-07-01' },
              { key: 'status', val: 'BASIC' },
              { key: 'profile_url', val: 'https://www.chess.com/member/SimoVip12', isLink: true }
            ]
          }
        ]
      }
    },
    {
      type: 'IP Address',
      desc: 'Real-time Autonomous System (ASN), ISP, reverse DNS, geolocation coordinates, and network topology.',
      payload: { query: '1.1.1.1', type: 'IP Address' },
      sampleResponse: {
        success: true,
        count: 2,
        records: [
          {
            source: 'IDENTITY_LOG',
            fields: [
              { key: 'ip', val: '1.1.1.1' },
              { key: 'location', val: 'Sydney, Australia' },
              { key: 'isp', val: 'Cloudflare, Inc.' },
              { key: 'asn', val: 'AS13335' },
              { key: 'domain', val: 'cloudflare.com' }
            ]
          },
          {
            source: 'NETWORK_TOPOLOGY',
            fields: [
              { key: 'coordinates', val: '-33.8688, 151.2093' },
              { key: 'timezone', val: 'Australia/Sydney' },
              { key: 'org', val: 'APNIC Research and Development' }
            ]
          }
        ]
      }
    },
    {
      type: 'Domain',
      desc: 'A/MX DNS resolution and subdomains discovered via Certificate Transparency logs (crt.sh).',
      payload: { query: 'breach.love', type: 'Domain' },
      sampleResponse: {
        success: true,
        count: 2,
        records: [
          {
            source: 'DNS_RECORDS',
            fields: [
              { key: 'domain', val: 'breach.love' },
              { key: 'a_record', val: '192.64.119.207' },
              { key: 'ttl', val: '1800s' },
              { key: 'status', val: 'ACTIVE_DNS_ROUTING' }
            ]
          },
          {
            source: 'CERTIFICATE_TRANSPARENCY',
            fields: [
              { key: 'domain', val: 'breach.love' },
              { key: 'subdomains', val: 'api.breach.love · cdn.breach.love · mail.breach.love' },
              { key: 'status', val: 'LOGGED_IN_CERT_TRANSPARENCY' }
            ]
          }
        ]
      }
    },
    {
      type: 'Password',
      desc: 'K-anonymity SHA-1 lookup checking compromise prevalence across billions of leaked plaintext credentials.',
      payload: { query: 'admin123', type: 'Password' },
      sampleResponse: {
        success: true,
        count: 1,
        records: [
          {
            source: 'PWNED_PASSWORDS_DATABASE',
            fields: [
              { key: 'password', val: 'admin123' },
              { key: 'sha1_hash', val: 'F865B53623B121FD34EE5426C792E5C33AF8C227' },
              { key: 'compromised_count', val: '3,861,493 times in public leaks' },
              { key: 'status', val: 'COMPROMISED_PLAINTEXT' }
            ]
          }
        ]
      }
    },
    {
      type: 'Minecraft UUID',
      desc: 'Direct Mojang API resolution for Player UUID, skin texture URLs, and username change history.',
      payload: { query: 'Notch', type: 'Minecraft UUID' },
      sampleResponse: {
        success: true,
        count: 1,
        records: [
          {
            source: 'MOJANG_REGISTRY',
            fields: [
              { key: 'username', val: 'Notch' },
              { key: 'uuid', val: '069a79f4-44e9-4726-a5be-fca90e38aaf5' },
              { key: 'skin_url', val: 'https://textures.minecraft.net/texture/...', isLink: true },
              { key: 'domain', val: 'mojang.com' }
            ]
          }
        ]
      }
    },
    {
      type: 'Steam ID',
      desc: 'Steam Community resolution for 64-bit SteamIDs, custom vanity URLs, avatars, and profile states.',
      payload: { query: 'valve', type: 'Steam ID' },
      sampleResponse: {
        success: true,
        count: 1,
        records: [
          {
            source: 'STEAM_COMMUNITY',
            fields: [
              { key: 'username', val: 'valve' },
              { key: 'display_name', val: 'f1sHeR' },
              { key: 'steam_id', val: '76561197977699530' },
              { key: 'profile_url', val: 'https://steamcommunity.com/id/valve', isLink: true }
            ]
          }
        ]
      }
    }
  ];

  const currentEndpoint = endpoints.find(e => e.type === selectedEndpoint) || endpoints[0];

  const getCurlCode = () => `curl -X POST "https://breach.love/api/osint/execute" \\
  -H "Content-Type: application/json" \\
  -d '${JSON.stringify(currentEndpoint.payload, null, 2)}'`;

  const getPythonCode = () => `import requests

url = "https://breach.love/api/osint/execute"
payload = ${JSON.stringify(currentEndpoint.payload, null, 4)}

response = requests.post(url, json=payload)
data = response.json()

print(f"Total findings: {data['count']}")
for record in data['records']:
    print(f"[{record['source']}]")
    for field in record['fields']:
        print(f"  {field['key']}: {field['val']}")`;

  const getJsCode = () => `const res = await fetch('https://breach.love/api/osint/execute', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(${JSON.stringify(currentEndpoint.payload, null, 2)})
});

const data = await res.json();
console.log('Results:', data.records);`;

  return (
    <div className="min-h-screen bg-black text-white font-mono flex flex-col items-center justify-start p-4 sm:p-8 select-none">
      {/* Brand Header */}
      <div className="w-full max-w-5xl flex items-center justify-between pb-5 mb-8 border-b border-[#181818]">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="flex items-center gap-2.5 text-zinc-300 hover:text-white transition-colors text-base font-extrabold"
          >
            <ArrowLeft className="w-4 h-4 text-emerald-400" />
            <span>BREACH.LOVE</span>
          </button>
          <span className="text-zinc-600 font-bold">/</span>
          <span className="text-white text-base font-bold tracking-wider">API</span>
        </div>

        <div className="flex items-center gap-6 text-sm text-zinc-300">
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="px-4 py-1.5 rounded-full bg-[#0c0c0c] border border-[#222222] hover:text-white hover:border-zinc-500 transition-colors"
          >
            Search
          </button>
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="hover:text-white transition-colors"
          >
            Prices
          </button>
          <a
            href="https://t.me/breachlovee"
            target="_blank"
            rel="noreferrer"
            className="hover:text-white transition-colors"
          >
            Telegram
          </a>
          <a
            href="https://discord.gg/W79YxXuPV"
            target="_blank"
            rel="noreferrer"
            className="hover:text-white transition-colors"
          >
            Discord
          </a>
          <span className="text-zinc-600">·</span>
          <span className="text-zinc-400">fp.m</span>
        </div>
      </div>

      <div className="w-full max-w-5xl space-y-8">
        {/* Hero Section */}
        <div className="space-y-4 pb-6 border-b border-[#181818]">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950/40 border border-emerald-900/60 text-xs text-emerald-400">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_#10b981]"></span>
            <span>API v1.0.0 · PUBLIC STATUS: ONLINE</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-wide text-white">
            Breach.love OSINT Engine API
          </h1>
          <p className="text-sm sm:text-base text-zinc-400 leading-relaxed max-w-3xl">
            Programmatic REST interface to our threat intelligence pipeline. Query infostealer telemetry, confirmed database breaches, Discord identity snowflakes, HLR telecom subscriber data, Mojang UUIDs, and live platform identities through a single unified endpoint.
          </p>
        </div>

        {/* Quick Spec Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-5 rounded-2xl bg-[#0b0b0b] border border-[#1c1c1c] space-y-1.5 shadow-md">
            <span className="text-xs text-zinc-500 uppercase tracking-wider block font-bold">Endpoint</span>
            <span className="text-sm font-bold text-white block">POST /api/osint/execute</span>
            <span className="text-xs text-zinc-400">JSON payload required</span>
          </div>
          <div className="p-5 rounded-2xl bg-[#0b0b0b] border border-[#1c1c1c] space-y-1.5 shadow-md">
            <span className="text-xs text-zinc-500 uppercase tracking-wider block font-bold">Rate Limits</span>
            <span className="text-sm font-bold text-emerald-400 block">60 req / min</span>
            <span className="text-xs text-zinc-400">No authentication required</span>
          </div>
          <div className="p-5 rounded-2xl bg-[#0b0b0b] border border-[#1c1c1c] space-y-1.5 shadow-md">
            <span className="text-xs text-zinc-500 uppercase tracking-wider block font-bold">Selectors</span>
            <span className="text-sm font-bold text-white block">10 Distinct Types</span>
            <span className="text-xs text-zinc-400">Strict routing & 0 false positives</span>
          </div>
        </div>

        {/* Type Selector Tabs */}
        <div className="space-y-4">
          <span className="text-xs sm:text-sm text-zinc-300 font-bold tracking-wide">
            SELECT FILTER TYPE:
          </span>
          <div className="flex items-center gap-2 overflow-x-auto pb-3 scrollbar-none">
            {endpoints.map((ep) => (
              <button
                key={ep.type}
                type="button"
                onClick={() => setSelectedEndpoint(ep.type)}
                className={`py-3 px-5 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all border ${
                  selectedEndpoint === ep.type
                    ? 'bg-[#222222] text-white border-zinc-400 shadow-[0_0_12px_rgba(255,255,255,0.08)] scale-[1.02]'
                    : 'bg-[#0b0b0b] text-zinc-400 border-[#1a1a1a] hover:border-zinc-700 hover:text-white'
                }`}
              >
                {ep.type}
              </button>
            ))}
          </div>
          <p className="text-sm text-zinc-400 italic">
            {currentEndpoint.desc}
          </p>
        </div>

        {/* Code Snippet & Interactive Request */}
        <div className="p-5 rounded-xl bg-[#090909] border border-[#171717] space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-[#141414]">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setCodeTab('curl')}
                className={`px-3 py-1 rounded text-xs transition-colors ${
                  codeTab === 'curl' ? 'bg-[#1f1f1f] text-white' : 'text-zinc-500 hover:text-zinc-300'
                }`}
              >
                cURL
              </button>
              <button
                type="button"
                onClick={() => setCodeTab('python')}
                className={`px-3 py-1 rounded text-xs transition-colors ${
                  codeTab === 'python' ? 'bg-[#1f1f1f] text-white' : 'text-zinc-500 hover:text-zinc-300'
                }`}
              >
                Python
              </button>
              <button
                type="button"
                onClick={() => setCodeTab('javascript')}
                className={`px-3 py-1 rounded text-xs transition-colors ${
                  codeTab === 'javascript' ? 'bg-[#1f1f1f] text-white' : 'text-zinc-500 hover:text-zinc-300'
                }`}
              >
                JavaScript
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                const text = codeTab === 'curl' ? getCurlCode() : codeTab === 'python' ? getPythonCode() : getJsCode();
                copyToClipboard(text, 'snippet');
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-[#141414] hover:bg-[#1f1f1f] text-zinc-300 text-xs transition-colors"
            >
              {copiedKey === 'snippet' ? (
                <>
                  <Check className="w-3 h-3 text-emerald-400" />
                  <span className="text-emerald-400">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3 h-3 text-zinc-400" />
                  <span>Copy Code</span>
                </>
              )}
            </button>
          </div>

          <pre className="p-4 rounded-lg bg-black border border-[#141414] text-xs text-zinc-300 overflow-x-auto select-all leading-relaxed">
            {codeTab === 'curl' && getCurlCode()}
            {codeTab === 'python' && getPythonCode()}
            {codeTab === 'javascript' && getJsCode()}
          </pre>
        </div>

        {/* Live Response Schema Preview */}
        <div className="p-5 rounded-xl bg-[#090909] border border-[#171717] space-y-3">
          <div className="flex items-center justify-between pb-3 border-b border-[#141414]">
            <span className="text-xs font-bold text-zinc-300 uppercase">
              Sample 200 OK Response Schema [{selectedEndpoint}]
            </span>
            <button
              type="button"
              onClick={() => copyToClipboard(JSON.stringify(currentEndpoint.sampleResponse, null, 2), 'response')}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-[#141414] hover:bg-[#1f1f1f] text-zinc-300 text-xs transition-colors"
            >
              {copiedKey === 'response' ? (
                <>
                  <Check className="w-3 h-3 text-emerald-400" />
                  <span className="text-emerald-400">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3 h-3 text-zinc-400" />
                  <span>Copy JSON</span>
                </>
              )}
            </button>
          </div>

          <pre className="p-4 rounded-lg bg-black border border-[#141414] text-xs text-zinc-400 overflow-x-auto select-all leading-relaxed max-h-96">
            {JSON.stringify(currentEndpoint.sampleResponse, null, 2)}
          </pre>
        </div>

        {/* Status Codes Table */}
        <div className="p-5 rounded-xl bg-[#090909] border border-[#171717] space-y-4">
          <span className="text-xs font-bold text-zinc-300 uppercase block pb-2 border-b border-[#141414]">
            HTTP Response Codes
          </span>
          <div className="space-y-2 text-xs">
            <div className="flex items-start gap-4">
              <span className="w-20 text-emerald-400 font-bold shrink-0">200 OK</span>
              <span className="text-zinc-400">Request processed successfully. Returns <code className="text-white">records</code> array with exact findings.</span>
            </div>
            <div className="flex items-start gap-4">
              <span className="w-20 text-amber-400 font-bold shrink-0">400 Bad</span>
              <span className="text-zinc-400">Missing <code className="text-white">query</code> parameter or query is whitespace-only.</span>
            </div>
            <div className="flex items-start gap-4">
              <span className="w-20 text-red-400 font-bold shrink-0">500 Err</span>
              <span className="text-zinc-400">Internal module timeout or unhandled execution error.</span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center pt-8 pb-4 text-xs text-zinc-600 border-t border-[#141414] space-x-2">
          <span>breach.love</span>
          <span>·</span>
          <a href="https://t.me/breachlovee" target="_blank" rel="noreferrer" className="hover:text-zinc-400">t.me/breachlovee</a>
          <span>·</span>
          <a href="https://discord.gg/W79YxXuPV" target="_blank" rel="noreferrer" className="hover:text-zinc-400">discord.gg/W79YxXuPV</a>
          <span>·</span>
          <span>discord: fp.m</span>
        </div>
      </div>
    </div>
  );
}
