const crypto = require('crypto');
const URL_ = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const TOK = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
const redis = async (cmd) => {
  const r = await fetch(URL_, { method: 'POST', headers: { Authorization: 'Bearer ' + TOK, 'Content-Type': 'application/json' }, body: JSON.stringify(cmd) });
  const j = await r.json();
  if (j.error) throw new Error(j.error);
  return j.result;
};
const sig = (p) => crypto.createHmac('sha256', process.env.TOKEN_SECRET || '').update(p).digest('base64url');
const mk = () => { const p = Buffer.from(JSON.stringify({ e: Date.now() + 90 * 864e5 })).toString('base64url'); return p + '.' + sig(p); };
const ok = (req) => {
  if (!process.env.TOKEN_SECRET) return false;
  const [p, s] = (req.headers.authorization || '').slice(7).split('.');
  if (!p || !s) return false;
  const a = Buffer.from(s), b = Buffer.from(sig(p));
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return false;
  try { return JSON.parse(Buffer.from(p, 'base64url').toString()).e > Date.now(); } catch (e) { return false; }
};
const same = (x, y) => { const a = Buffer.from(String(x)), b = Buffer.from(String(y)); return a.length === b.length && crypto.timingSafeEqual(a, b); };
module.exports = { redis, mk, ok, same, ready: () => !!(URL_ && TOK && process.env.TOKEN_SECRET && process.env.APP_PASSWORD) };
