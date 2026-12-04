const { redis, ready } = require('./_u');
module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (!ready()) return res.status(200).json({ ok: false, error: 'config' });
  try { await redis(['PING']); return res.status(200).json({ ok: true }); }
  catch (e) { return res.status(200).json({ ok: false, error: 'redis' }); }
};
