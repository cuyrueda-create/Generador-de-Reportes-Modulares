export function normalize(rows = []) {
if (!Array.isArray(rows)) throw new TypeError('Dataset debe ser un arreglo');
return rows.map((r, idx) => {
const categoria = (typeof r?.categoria === 'string' && r.categoria.trim() !== '') ? r.categoria.trim() : 'sin-categoria';
const monto = typeof r?.monto === 'number' ? r.monto : Number(r?.monto);
if (!Number.isFinite(monto) || monto < 0) throw new Error(`Registro ${idx + 1}: monto inválido`);
return { categoria, monto };
});
}