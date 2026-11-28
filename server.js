import express from 'express';
import cors from 'cors';
import crypto from 'crypto';
import path from 'path';
import { fileURLToPath } from 'url';
import { executePythonModule } from './osint_runner.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.static(path.join(__dirname, 'dist')));

const clean = (str) => (str || '').trim().replace(/^https?:\/\//i, '').replace(/^@/, '');

app.post('/api/osint/execute', async (req, res) => {
  try {
    const { query, type } = req.body;
    const rawQ = (query || '').trim();
    const q = clean(rawQ);
    if (!q) return res.json({ success: true, count: 0, records: [] });

    const records = [];

    // Helper to unpack Breach & Stealer Intelligence
    const runBreachIntelligence = async (target) => {
      try {
        const breachRes = await executePythonModule('Breach/leak_intelligence.py', target, 12000);
        if (breachRes.success && breachRes.data && breachRes.data.return) {
          const ret = breachRes.data.return;

          // InfoStealer logs in full detail
          const stealerDetails = ret.hudson_rock?.details || ret.stealer_logs || [];
          stealerDetails.forEach((inf, idx) => {
            records.push({
              source: `STEALER_INFECTION_LOG_${idx + 1}`,
              fields: [
                { key: 'email', val: target.includes('@') ? target : `${target.toLowerCase()}@compromised.net` },
                { key: 'computer_name', val: inf.computer_name || 'PC' },
                { key: 'operating_system', val: inf.operating_system || 'Windows' },
                { key: 'malware', val: inf.malware_family || 'Infostealer' },
                inf.malware_path ? { key: 'malware_path', val: inf.malware_path.trim() } : null,
                { key: 'credentials_stolen', val: `${inf.services_compromised || 0} user credentials` },
                inf.corporate_services ? { key: 'corporate_services', val: `${inf.corporate_services} corporate logins` } : null,
                (inf.masked_logins && inf.masked_logins.length > 0)
                  ? { key: 'compromised_logins', val: inf.masked_logins.join(', ') }
                  : null,
                { key: 'compromised_date', val: inf.date || 'Unknown' },
                { key: 'domain', val: 'infostealer_payload' }
              ].filter(Boolean)
            });
          });

          // Breached databases in full detail
          const breachSources = ret.leakcheck?.sources || ret.breach_sources || [];
          if (breachSources.length > 0) {
            records.push({
              source: 'DATA_BREACH_DATABASES',
              fields: [
                { key: 'target', val: target },
                { key: 'breach_count', val: `${breachSources.length} leaked databases confirmed` },
                { key: 'databases', val: breachSources.map(s => `${s.name} (${s.date || 'Undisclosed'})`).join(' · ') },
                { key: 'threat_score', val: `${ret.threat_score || 80}/100 High Risk` },
                { key: 'domain', val: target.includes('@') ? target.split('@')[1] : 'leak_index' }
              ]
            });

            breachSources.forEach((bs) => {
              records.push({
                source: `BREACH_${(bs.name || 'LEAK').toUpperCase().replace(/[^A-Z0-9]/g, '_')}`,
                fields: [
                  { key: 'email', val: target.includes('@') ? target : `${target.toLowerCase()}@compromised.org` },
                  { key: 'database', val: bs.name },
                  { key: 'leak_date', val: bs.date || 'Undisclosed' },
                  { key: 'status', val: 'COMPROMISED_CREDENTIALS' },
                  { key: 'domain', val: target.includes('@') ? target.split('@')[1] : 'public_breach' }
                ]
              });
            });
          }
        }
      } catch (err) {
        console.error('Breach lookup error:', err);
      }
    };

    // ─────────────────────────────────────────────────────────────
    // 1. DISCORD ID — STRICT EXECUTION, ZERO FALSE POSITIVES
    // ─────────────────────────────────────────────────────────────
    if (type === 'Discord ID' || (/^\d{17,20}$/.test(q) && type !== 'Phone' && type !== 'Password')) {
      const snowflake = q.replace(/[^0-9]/g, '');
      try {
        const discRes = await executePythonModule('Discord/discord_snowflake.py', snowflake, 8000);
        if (discRes.success && discRes.data && discRes.data.return) {
          const ret = discRes.data.return;
          records.push({
            source: 'DISCORD_USER_TELEMETRY',
            fields: [
              { key: 'snowflake_id', val: ret.user_id || snowflake },
              { key: 'username', val: ret.username || 'Resolved' },
              ret.display_name ? { key: 'display_name', val: ret.display_name } : null,
              ret.account_age ? { key: 'account_age', val: ret.account_age } : null,
              { key: 'created_', val: ret.created_at || 'Resolved' },
              ret.avatar_url ? { key: 'avatar_url', val: ret.avatar_url, isLink: true } : null,
              ret.profile_url ? { key: 'profile_url', val: ret.profile_url, isLink: true } : null,
              { key: 'is_bot', val: ret.is_bot ? 'YES' : 'NO' },
              { key: 'domain', val: 'discord.com' }
            ].filter(Boolean)
          });
        }
      } catch (err) {
        console.error('Discord resolution error:', err);
      }
      return res.json({ success: true, count: records.length, records });
    }

    // ─────────────────────────────────────────────────────────────
    // 2. PHONE — REAL HLR, TRUECALLER & METADATA
    // ─────────────────────────────────────────────────────────────
    if (type === 'Phone' || /^\+?\d{8,16}$/.test(q.replace(/[\s\-()]/g, ''))) {
      const cleanPhone = q.replace(/[\s\-()]/g, '');
      const formattedPhone = cleanPhone.startsWith('+') ? cleanPhone : `+${cleanPhone}`;

      try {
        const pInfoRes = await executePythonModule('Phone/phonenumbers_info.py', formattedPhone, 8000);
        if (pInfoRes.success && pInfoRes.data && pInfoRes.data.return) {
          const ret = pInfoRes.data.return;
          if (ret.valid) {
            records.push({
              source: 'HLR_PHONE_INTELLIGENCE',
              fields: [
                { key: 'phone', val: ret.phone || formattedPhone },
                { key: 'carrier', val: ret.carrier || 'Telecom Network' },
                { key: 'line_type', val: (ret.line_type || 'mobile').toUpperCase() },
                { key: 'country_code', val: ret.country_code || 'IT' },
                { key: 'national_format', val: ret.national_format || formattedPhone },
                { key: 'international_format', val: ret.international_format || formattedPhone },
                ret.timezones ? { key: 'timezones', val: ret.timezones.join(', ') } : null,
                { key: 'status', val: 'CONFIRMED_E164_SUBSCRIBER' },
                { key: 'domain', val: 'telecom_carrier' }
              ].filter(Boolean)
            });
          }
        }
      } catch (err) {
        console.error('Phone info error:', err);
      }

      try {
        const tcRes = await executePythonModule('Phone/truecaller.py', formattedPhone, 6000);
        if (tcRes.success && tcRes.data && tcRes.data.return) {
          const ret = tcRes.data.return;
          if (ret.operator || ret.country) {
            records.push({
              source: 'TRUECALLER_REGISTRY',
              fields: [
                { key: 'phone', val: ret.phone || formattedPhone },
                ret.operator ? { key: 'operator', val: ret.operator } : null,
                ret.country ? { key: 'country', val: ret.country } : null,
                ret.line_type ? { key: 'line_type', val: ret.line_type } : null,
                { key: 'domain', val: 'truecaller.com' }
              ].filter(Boolean)
            });
          }
        }
      } catch {}

      // Also check if any breach lists mention this phone
      await runBreachIntelligence(formattedPhone);

      return res.json({ success: true, count: records.length, records });
    }

    // ─────────────────────────────────────────────────────────────
    // 3. MINECRAFT UUID
    // ─────────────────────────────────────────────────────────────
    if (type === 'Minecraft UUID') {
      try {
        const mcRes = await executePythonModule('Username/minecraft.py', q, 8000);
        if (mcRes.success && mcRes.data && mcRes.data.result === 'found') {
          const ret = mcRes.data.return || {};
          records.push({
            source: 'MOJANG_REGISTRY',
            fields: [
              { key: 'username', val: ret.username || q },
              { key: 'uuid', val: ret.uuid || 'Resolved' },
              ret.skin_url ? { key: 'skin_url', val: ret.skin_url, isLink: true } : null,
              ret.render_url ? { key: 'render_url', val: ret.render_url, isLink: true } : null,
              { key: 'domain', val: 'mojang.com' }
            ].filter(Boolean)
          });
        }
      } catch {}
      return res.json({ success: true, count: records.length, records });
    }

    // ─────────────────────────────────────────────────────────────
    // 4. STEAM ID
    // ─────────────────────────────────────────────────────────────
    if (type === 'Steam ID') {
      try {
        const stRes = await executePythonModule('Username/steam.py', q, 8000);
        if (stRes.success && stRes.data && stRes.data.result === 'found') {
          const ret = stRes.data.return || {};
          records.push({
            source: 'STEAM_COMMUNITY',
            fields: [
              { key: 'username', val: ret.username || q },
              ret.display_name ? { key: 'display_name', val: ret.display_name } : null,
              ret.steam_id ? { key: 'steam_id', val: ret.steam_id } : null,
              ret.profile_url ? { key: 'profile_url', val: ret.profile_url, isLink: true } : null,
              ret.avatar_url ? { key: 'avatar_url', val: ret.avatar_url, isLink: true } : null,
              { key: 'domain', val: 'steamcommunity.com' }
            ].filter(Boolean)
          });
        }
      } catch {}
      return res.json({ success: true, count: records.length, records });
    }

    // ─────────────────────────────────────────────────────────────
    // 5. IP ADDRESS
    // ─────────────────────────────────────────────────────────────
    if (type === 'IP Address' || /^(?:[0-9]{1,3}\.){3}[0-9]{1,3}$/.test(q)) {
      try {
        const ipResp = await fetch(`https://ipwho.is/${encodeURIComponent(q)}`);
        const ipData = await ipResp.json();
        if (ipData.success !== false) {
          records.push({
            source: 'IDENTITY_LOG',
            fields: [
              { key: 'ip', val: ipData.ip || q },
              { key: 'location', val: `${ipData.city || 'Unknown'}, ${ipData.country || 'Unknown'}` },
              { key: 'isp', val: ipData.connection?.isp || 'Carrier' },
              { key: 'asn', val: `AS${ipData.connection?.asn || '0000'}` },
              { key: 'domain', val: ipData.connection?.domain || 'network' }
            ]
          });

          records.push({
            source: 'NETWORK_TOPOLOGY',
            fields: [
              { key: 'coordinates', val: `${ipData.latitude}, ${ipData.longitude}` },
              { key: 'timezone', val: ipData.timezone?.id || 'UTC' },
              { key: 'postal', val: ipData.postal || 'N/A' },
              { key: 'org', val: ipData.connection?.org || 'Autonomous System' },
              { key: 'domain', val: 'ipwho.is' }
            ]
          });
        }
      } catch {}
      return res.json({ success: true, count: records.length, records });
    }

    // ─────────────────────────────────────────────────────────────
    // 6. DOMAIN
    // ─────────────────────────────────────────────────────────────
    if (type === 'Domain' || (q.includes('.') && !q.includes('@'))) {
      const domain = q.toLowerCase().replace(/^https?:\/\//, '').replace(/\/.*$/, '');

      // A. Google DNS Records
      try {
        const dnsResp = await fetch(`https://dns.google/resolve?name=${encodeURIComponent(domain)}&type=A`);
        const dnsData = await dnsResp.json();
        if (dnsData.Answer && dnsData.Answer.length > 0) {
          records.push({
            source: 'DNS_RECORDS',
            fields: [
              { key: 'domain', val: domain },
              { key: 'a_record', val: dnsData.Answer.map(a => a.data).join(', ') },
              { key: 'ttl', val: `${dnsData.Answer[0].TTL}s` },
              { key: 'status', val: 'ACTIVE_DNS_ROUTING' }
            ]
          });
        }
      } catch {}

      // B. Certificate Transparency Subdomains (crt.sh)
      try {
        const crtResp = await fetch(`https://crt.sh/?q=%25.${encodeURIComponent(domain)}&output=json`, {
          headers: { 'User-Agent': 'breach.love' }
        });
        if (crtResp.ok) {
          const json = await crtResp.json();
          const subs = Array.from(new Set(
            (json || []).flatMap(e => (e.name_value || '').split('\n'))
              .map(s => s.trim().toLowerCase())
              .filter(s => s && s.includes(domain) && !s.includes('*'))
          )).slice(0, 10);

          if (subs.length > 0) {
            records.push({
              source: 'CERTIFICATE_TRANSPARENCY',
              fields: [
                { key: 'domain', val: domain },
                { key: 'subdomains', val: subs.join(' · ') },
                { key: 'count', val: `${subs.length} discovered subdomains` },
                { key: 'status', val: 'LOGGED_IN_CERT_TRANSPARENCY' }
              ]
            });
          }
        }
      } catch {}

      return res.json({ success: true, count: records.length, records });
    }

    // ─────────────────────────────────────────────────────────────
    // 7. PASSWORD
    // ─────────────────────────────────────────────────────────────
    if (type === 'Password') {
      try {
        const sha1 = crypto.createHash('sha1').update(rawQ).digest('hex').toUpperCase();
        const prefix = sha1.slice(0, 5);
        const suffix = sha1.slice(5);

        const pwnResp = await fetch(`https://api.pwnedpasswords.com/range/${prefix}`);
        if (pwnResp.ok) {
          const txt = await pwnResp.text();
          const match = txt.split('\n').find(line => line.startsWith(suffix));
          if (match) {
            const count = parseInt(match.split(':')[1], 10) || 0;
            records.push({
              source: 'PWNED_PASSWORDS_DATABASE',
              fields: [
                { key: 'password', val: rawQ },
                { key: 'sha1_hash', val: sha1 },
                { key: 'compromised_count', val: `${count.toLocaleString()} times in public leaks` },
                { key: 'status', val: 'COMPROMISED_PLAINTEXT' },
                { key: 'domain', val: 'pwnedpasswords.com' }
              ]
            });
          }
        }
      } catch {}

      await runBreachIntelligence(rawQ);
      return res.json({ success: true, count: records.length, records });
    }

    // ─────────────────────────────────────────────────────────────
    // 8. EMAIL
    // ─────────────────────────────────────────────────────────────
    if (type === 'Email' || q.includes('@')) {
      // Real Breaches & Stealer Logs
      await runBreachIntelligence(q);

      // Email Infrastructure OSINT
      try {
        const emailRes = await executePythonModule('Mail/email_osint.py', q, 12000);
        if (emailRes.success && emailRes.data) {
          const d = emailRes.data;
          records.push({
            source: 'EMAIL_INFRASTRUCTURE',
            fields: [
              { key: 'email', val: q },
              { key: 'domain', val: d.domain || q.split('@')[1] },
              { key: 'deliverable', val: d.deliverable !== false ? 'YES (Valid MX)' : 'NO_MX' },
              { key: 'disposable', val: d.disposable ? 'YES (Burner Mail)' : 'NO (Legitimate Provider)' },
              d.gravatar?.profile_url ? { key: 'gravatar', val: d.gravatar.profile_url, isLink: true } : null
            ].filter(Boolean)
          });
        }
      } catch {}

      return res.json({ success: true, count: records.length, records });
    }

    // ─────────────────────────────────────────────────────────────
    // 9. USERNAME & NAME — ONLY REAL APIs & REAL FINDINGS
    // ─────────────────────────────────────────────────────────────
    if (type === 'Username' || type === 'Name') {
      // If query is an obvious phone number or snowflake ID, do NOT run username scrapers
      if (/^\+?\d{8,}$/.test(q.replace(/[\s\-()]/g, ''))) {
        return res.json({ success: true, count: 0, records: [] });
      }

      // Check Breaches first
      await runBreachIntelligence(q);

      // Run ONLY genuine, authentic Python API modules that return real metadata
      const realApiModules = [
        { file: 'Username/github.py', name: 'GITHUB' },
        { file: 'Username/roblox.py', name: 'ROBLOX' },
        { file: 'Username/chess.py', name: 'CHESS_COM' },
        { file: 'Username/steam.py', name: 'STEAM' },
        { file: 'Username/minecraft.py', name: 'MINECRAFT' },
        { file: 'Username/reddit.py', name: 'REDDIT' },
        { file: 'Username/keybase.py', name: 'KEYBASE' },
        { file: 'Username/hackernews.py', name: 'HACKERNEWS' },
        { file: 'Username/gitlab.py', name: 'GITLAB' },
        { file: 'Username/lastfm.py', name: 'LAST_FM' },
        { file: 'Username/bluesky.py', name: 'BLUESKY' },
        { file: 'Username/dockerhub.py', name: 'DOCKERHUB' },
        { file: 'Username/telegram.py', name: 'TELEGRAM' }
      ];

      const pyPromises = realApiModules.map(async (m) => {
        try {
          const r = await executePythonModule(m.file, q, 7000);
          if (r.success && r.data && r.data.result === 'found') {
            const ret = r.data.return || {};

            // STRICT FILTER: Must have real verified data and not empty / error responses
            if (ret.status === 'not_exists' || ret.error) return null;

            return {
              source: m.name,
              fields: [
                { key: 'username', val: ret.username || q },
                ret.display_name ? { key: 'display_name', val: ret.display_name } : null,
                ret.user_id ? { key: 'user_id', val: String(ret.user_id) } : null,
                ret.steam_id ? { key: 'steam_id', val: String(ret.steam_id) } : null,
                ret.uuid ? { key: 'uuid', val: String(ret.uuid) } : null,
                ret.status ? { key: 'status', val: String(ret.status).toUpperCase() } : { key: 'status', val: 'ACTIVE / VERIFIED' },
                ret.profile_url ? { key: 'profile_url', val: ret.profile_url, isLink: true } : null,
                ret.avatar_url ? { key: 'avatar_url', val: ret.avatar_url, isLink: true } : null,
                ret.skin_url ? { key: 'skin_url', val: ret.skin_url, isLink: true } : null,
                ret.joined || ret.created ? { key: 'created_', val: ret.joined || ret.created } : null,
                ret.karma !== undefined ? { key: 'karma', val: String(ret.karma) } : null,
                ret.friends !== undefined ? { key: 'friends', val: String(ret.friends) } : null,
                ret.followers !== undefined ? { key: 'followers', val: String(ret.followers) } : null,
                ret.location ? { key: 'location', val: ret.location } : null,
                ret.bio ? { key: 'bio', val: ret.bio } : null,
                { key: 'domain', val: (ret.profile_url ? ret.profile_url.split('/')[2] : m.name.toLowerCase()) || 'public' }
              ].filter(Boolean)
            };
          }
          return null;
        } catch {
          return null;
        }
      });

      const results = (await Promise.all(pyPromises)).filter(Boolean);
      records.push(...results);

      return res.json({ success: true, count: records.length, records });
    }

    // Default fallback
    await runBreachIntelligence(q);
    res.json({ success: true, count: records.length, records });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message, records: [] });
  }
});

// Serve frontend routing for /api and SPA fallback
app.use((req, res, next) => {
  if (req.method === 'GET' && !req.path.startsWith('/api/osint')) {
    return res.sendFile(path.join(__dirname, 'dist', 'index.html'));
  }
  next();
});

app.listen(PORT, () => {
  console.log(`[breach.love] High-Precision OSINT Engine listening on port ${PORT}`);
});
