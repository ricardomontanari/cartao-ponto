const { redis, ok, ready } = require('./_u');
module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (!ready()) return res.status(503).json({ error: 'Servidor não configurado.' });
  if (!ok(req)) return res.status(401).json({ error: 'Não autorizado.' });
  try {
    const raw = await redis(['GET', 'cp:data']);
    const cur = raw ? JSON.parse(raw) : { v: 0, data: null };
    if (req.method === 'GET') return res.status(200).json(cur);
    if (req.method === 'PUT') {
      const b = req.body || {};
      if (!b.data || typeof b.data !== 'object' || !b.data.days) return res.status(400).json({ error: 'Dados inválidos.' });
      if (b.v !== cur.v) return res.status(409).json({ error: 'Conflito', v: cur.v });
      const next = { v: cur.v + 1, data: b.data };
      await redis(['SET', 'cp:data', JSON.stringify(next)]);
      // cópia automática (no máximo 1 por hora, guarda as últimas 30)
      const last = await redis(['GET', 'cp:lasth']), now = Date.now();
      if (!last || now - Number(last) > 36e5) {
        await redis(['LPUSH', 'cp:hist', JSON.stringify({ t: now, d: b.data })]);
        await redis(['LTRIM', 'cp:hist', 0, 29]);
        await redis(['SET', 'cp:lasth', String(now)]);
      }
      return res.status(200).json({ v: next.v });
    }
    return res.status(405).json({ error: 'Método inválido.' });
  } catch (e) { return res.status(500).json({ error: 'Erro no servidor.' }); }
};
