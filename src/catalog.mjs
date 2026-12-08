export const products = Object.freeze([
  Object.freeze({ id: 'atlas-mug', name: 'Atlas ceramic mug', priceCents: 1800, stock: 24 }),
  Object.freeze({ id: 'atlas-notebook', name: 'Atlas field notebook', priceCents: 1250, stock: 40 }),
  Object.freeze({ id: 'atlas-tote', name: 'Atlas canvas tote', priceCents: 2200, stock: 16 }),
]);
export function quote(items) {
  if (!Array.isArray(items) || items.length < 1 || items.length > 20) throw new Error('invalid items');
  const seen = new Set();
  const lines = items.map(item => {
    if (!item || typeof item !== 'object') throw new Error('invalid item');
    const p = products.find(p => p.id === item.id);
    if (!p || seen.has(p.id) || !Number.isInteger(item.quantity) || item.quantity < 1 || item.quantity > p.stock) throw new Error('invalid item or quantity');
    seen.add(p.id);
    return { id: p.id, name: p.name, quantity: item.quantity, unitPriceCents: p.priceCents, lineTotalCents: p.priceCents * item.quantity };
  });
  return { currency: 'USD', lines, totalCents: lines.reduce((s,l)=>s+l.lineTotalCents,0) };
}
