export function totals(rows = []) {
const total = rows.reduce((s, r) => s + Number(r.monto || 0), 0);
const avg = rows.length === 0 ? 0 : total / rows.length;
return { total, avg };
}


export function byCategory(rows = []) {
const map = new Map();
for (const r of rows) map.set(r.categoria, (map.get(r.categoria) ?? 0) + Number(r.monto));
const arr = Array.from(map, ([categoria, total]) => ({ categoria, total }));
arr.sort((a, b) => b.total - a.total);
return arr;
}