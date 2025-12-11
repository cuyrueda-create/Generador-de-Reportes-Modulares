function formatCurrencyNumber(num) {
return new Intl.NumberFormat('es-CO', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(num);
}


export function renderReport({ total = 0, avg = 0, byCat = [], meta = {} } = {}) {
const fecha = meta.fecha ?? new Date().toISOString().slice(0, 10);
const registros = meta.registros ?? 0;
const lines = [];
lines.push('=== REPORTE DE VENTAS ===');
lines.push('');
lines.push(`Fecha de ejecución: ${fecha}`);
lines.push('');
lines.push(`Registros procesados: ${registros}`);
lines.push('');
lines.push('Totales:');
lines.push('');
lines.push(` - Total general: $ ${formatCurrencyNumber(total)}`);
lines.push('');
lines.push(` - Promedio por registro: $ ${formatCurrencyNumber(avg)}`);
lines.push('');
lines.push('Por categoría (desc):');
lines.push('');
if (byCat.length === 0) lines.push(' (sin categorías)');
else byCat.forEach((c, i) => lines.push(` ${i + 1}) ${c.categoria}: $ ${formatCurrencyNumber(c.total)}`));
return lines.join('\n');
}