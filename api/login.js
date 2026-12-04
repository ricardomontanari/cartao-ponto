const { redis, mk, same, ready } = require('./_u');
module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Método inválido.' });
  if (!ready()) return res.status(503).json({ error: 'Servidor não configurado (veja o README).' });
  try {
    const n = await redis(['INCR', 'cp:fail']);
    if (n === 1) await redis(['EXPIRE', 'cp:fail', 900]);
    if (n > 10) return res.status(429).json({ error: 'Muitas tentativas. Aguarde 15 minutos.' });
    const pw = (req.body && req.body.password) || '';
    if (!same(pw, process.env.APP_PASSWORD)) return res.status(401).json({ error: 'Senha incorreta.' });
    await redis(['DEL', 'cp:fail']);
    return res.status(200).json({ token: mk() });
  } catch (e) { return res.status(500).json({ error: 'Erro no servidor.' }); }
};
