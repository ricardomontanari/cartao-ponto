const { redis, ok, ready } = require('./_u');
module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (!ready()) return res.status(503).json({ error: 'Servidor não configurado.' });
  if (!ok(req)) return res.status(401).json({ error: 'Não autorizado.' });
  try {
    const L = await redis(['LRANGE', 'cp:hist', 0, 29]);
    const i = req.query && req.query.i;
    if (i !== undefined) {
      const x = L[+i];
      if (!x) return res.status(404).json({ error: 'Não encontrado.' });
      return res.status(200).json(JSON.parse(x));
    }
    return res.status(200).json(L.map((s, k) => { const x = JSON.parse(s); return { i: k, t: x.t, n: Object.keys((x.d || {}).days || {}).length }; }));
  } catch (e) { return res.status(500).json({ error: 'Erro no servidor.' }); }
};
