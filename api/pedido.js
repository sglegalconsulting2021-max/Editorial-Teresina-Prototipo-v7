// Devuelve los datos de un pedido pagado en Stripe para avisar a la editorial desde gracias.html.
// Solo responde si la sesión existe y está pagada; usa STRIPE_SECRET_KEY de Vercel.
module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  const id = String((req.query && req.query.id) || '');
  if (!/^cs_(live|test)_[A-Za-z0-9]{10,200}$/.test(id)) return res.status(400).json({ error: 'id' });
  const kname = Object.keys(process.env).find(k => k.toUpperCase() === 'STRIPE_SECRET_KEY');
  const key = kname ? String(process.env[kname]).trim() : '';
  if (!key) return res.status(503).json({ error: 'pago-no-configurado' });
  try {
    const r = await fetch(`https://api.stripe.com/v1/checkout/sessions/${id}?expand[]=line_items`, { headers: { Authorization: `Bearer ${key}` } });
    const s = await r.json();
    if (!r.ok || s.payment_status !== 'paid') return res.status(404).json({ error: 'no-pagado' });
    const c = s.customer_details || {}, sh = (s.collected_information && s.collected_information.shipping_details) || s.shipping_details || {};
    const a = sh.address || c.address || {};
    const eur = n => (n / 100).toFixed(2).replace('.', ',') + ' €';
    const lineas = ((s.line_items && s.line_items.data) || []).map(l => `${l.quantity} × ${l.description} (${eur(l.amount_total)})`);
    return res.status(200).json({
      pedido: s.id, fecha: new Date(s.created * 1000).toISOString(), total: eur(s.amount_total || 0),
      nombre: sh.name || c.name || '', email: c.email || '', telefono: c.phone || '',
      direccion: [a.line1, a.line2, a.postal_code, a.city, a.state, a.country].filter(Boolean).join(', '),
      lineas
    });
  } catch (e) { console.error(e); return res.status(502).json({ error: 'stripe' }); }
};
