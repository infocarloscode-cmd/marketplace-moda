// src/components/ReportesTienda.jsx
//
// Reportes de ventas de la tienda con lo que se vendió por el marketplace:
//   - Resumen del período: vendido, lo que le toca a la tienda, comisión,
//     pedidos, prendas y ticket promedio.
//   - Ventas por día (barras) y prendas más vendidas.
//   - Historial de ventas con búsqueda, filtro por estado y descarga en CSV.
//
// Una línea cuenta como venta si la tienda no la marcó "sin stock" y el pedido
// no se canceló. «Entregado» = el pedido ya llegó al cliente.

import { useEffect, useMemo, useState } from 'react';
import { ventasDeMiTienda, ESTADOS_PEDIDO, ESTADOS_TIENDA } from '../lib/datos';
import { useCart } from '../context/CartContext';
import { formatBs } from '../utils/exchangeRate';
import { ZONAS } from '../config/marca';

const DIA = 86400000;
const inicioDelDia = (d = new Date()) => new Date(d.getFullYear(), d.getMonth(), d.getDate());

// Períodos: [id, etiqueta, () => [desde, hasta]]
const PERIODOS = [
    ['hoy', 'Hoy', () => [inicioDelDia(), null]],
    ['7d', '7 días', () => [new Date(inicioDelDia().getTime() - 6 * DIA), null]],
    ['30d', '30 días', () => [new Date(inicioDelDia().getTime() - 29 * DIA), null]],
    ['mes', 'Este mes', () => { const h = new Date(); return [new Date(h.getFullYear(), h.getMonth(), 1), null]; }],
    ['mes_pasado', 'Mes pasado', () => { const h = new Date(); return [new Date(h.getFullYear(), h.getMonth() - 1, 1), new Date(h.getFullYear(), h.getMonth(), 1)]; }],
    ['todo', 'Todo', () => [new Date(2020, 0, 1), null]],
];

const usd = (n) => `$${n.toFixed(2)}`;
const fechaCorta = (d) => new Date(d).toLocaleDateString('es-VE', { day: '2-digit', month: 'short' });
const fechaHora = (d) => new Date(d).toLocaleString('es-VE', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' });
const nombreZona = (id) => ZONAS.find((z) => z.id === id)?.nombre || id;
const nombreEstado = (id) => ESTADOS_PEDIDO.find((e) => e.id === id)?.label || (id === 'cancelado' ? 'Cancelado' : id);

const lineaVendida = (p, l) => p.estado !== 'cancelado' && l.estadoTienda !== 'sin_stock';

function Tarjeta({ titulo, valor, detalle }) {
    return (
        <div className="bg-white border border-gray-100 rounded-2xl p-4">
            <p className="text-[11px] font-bold text-gray-500 uppercase tracking-wide">{titulo}</p>
            <p className="text-2xl font-black text-gray-900 mt-1 tabular-nums">{valor}</p>
            {detalle && <p className="text-[11px] text-gray-500 mt-0.5">{detalle}</p>}
        </div>
    );
}

// Barras de ventas por día (una sola serie: sin leyenda). Tooltip al pasar el dedo o el ratón.
function BarrasPorDia({ dias }) {
    const [activo, setActivo] = useState(null);
    const max = Math.max(...dias.map((d) => d.total), 1);
    const marcas = dias.length <= 8 ? dias.map((_, i) => i) : [0, Math.floor(dias.length / 2), dias.length - 1];
    const sel = activo != null ? dias[activo] : null;

    return (
        <div className="bg-white border border-gray-100 rounded-2xl p-4">
            <div className="flex items-baseline justify-between gap-2">
                <p className="text-sm font-black text-gray-900">Ventas por día</p>
                <p className="text-[12px] text-gray-500 h-4 tabular-nums">
                    {sel ? `${fechaCorta(sel.fecha)} · ${usd(sel.total)} · ${sel.pedidos} pedido${sel.pedidos === 1 ? '' : 's'}` : 'Toca una barra'}
                </p>
            </div>
            <div className="relative mt-3 h-36 flex items-end gap-[2px] border-b border-gray-200" onMouseLeave={() => setActivo(null)}>
                {dias.map((d, i) => (
                    <button
                        key={d.fecha.toISOString()} type="button"
                        onMouseEnter={() => setActivo(i)} onFocus={() => setActivo(i)} onClick={() => setActivo(i)}
                        aria-label={`${fechaCorta(d.fecha)}: ${usd(d.total)}`}
                        className="flex-1 h-full flex items-end group"
                    >
                        <span
                            className={`w-full rounded-t-[4px] transition-colors ${activo === i ? 'bg-indigo-800' : 'bg-cobalto group-hover:bg-indigo-700'}`}
                            style={{ height: d.total > 0 ? `${Math.max(3, (d.total / max) * 100)}%` : '0' }}
                        />
                    </button>
                ))}
            </div>
            <div className="relative h-4 mt-1 text-[10px] text-gray-400">
                {marcas.map((i) => (
                    <span key={i} className="absolute -translate-x-1/2 whitespace-nowrap"
                        style={{ left: `${((i + 0.5) / dias.length) * 100}%` }}>
                        {fechaCorta(dias[i].fecha)}
                    </span>
                ))}
            </div>
        </div>
    );
}

function descargarCSV(pedidos, nombreTienda) {
    const filas = [['Fecha', 'Código', 'Estado pedido', 'Prenda', 'Talla', 'Cantidad', 'Precio unit. ($)', 'Total ($)', 'Te corresponde ($)', 'Estado en tienda', 'Zona', 'Pago', 'Tasa BCV']];
    for (const p of pedidos) {
        for (const l of p.lineas) {
            filas.push([
                new Date(p.fecha).toLocaleString('es-VE'), p.codigo, nombreEstado(p.estado), l.nombre, l.talla, l.cantidad,
                l.precio.toFixed(2), (l.precio * l.cantidad).toFixed(2), l.pago.toFixed(2),
                ESTADOS_TIENDA[l.estadoTienda]?.label || l.estadoTienda, nombreZona(p.zona),
                p.metodoPago === 'cash' ? 'Efectivo' : 'Pago Móvil / Transferencia', p.tasa ?? '',
            ]);
        }
    }
    // Punto y coma: Excel en español lo abre en columnas directamente
    const csv = '\uFEFF' + filas.map((f) => f.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(';')).join('\n');
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = `ventas-${(nombreTienda || 'tienda').toLowerCase().replace(/\s+/g, '-')}-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
}

export default function ReportesTienda({ store }) {
    const { toBs } = useCart();
    const [periodo, setPeriodo] = useState('30d');
    const [carga, setCarga] = useState({ clave: null, pedidos: [], error: '' });
    const [busqueda, setBusqueda] = useState('');
    const [filtroEstado, setFiltroEstado] = useState('todos');
    const [verTodo, setVerTodo] = useState(false);

    const storeId = store?.id ?? null;
    const clave = `${storeId}-${periodo}`;
    useEffect(() => {
        if (storeId == null) return;
        let activo = true;
        const [desde] = PERIODOS.find(([id]) => id === periodo)[2]();
        ventasDeMiTienda(storeId, desde)
            .then((pedidos) => { if (activo) setCarga({ clave: `${storeId}-${periodo}`, pedidos, error: '' }); })
            .catch(() => { if (activo) setCarga({ clave: `${storeId}-${periodo}`, pedidos: [], error: 'No se pudieron cargar tus ventas. Revisa tu conexión.' }); });
        return () => { activo = false; };
    }, [storeId, periodo]);

    const cargando = carga.clave !== clave;
    const pedidos = useMemo(() => {
        if (cargando) return [];
        const [, hasta] = PERIODOS.find(([id]) => id === periodo)[2]();
        return hasta ? carga.pedidos.filter((p) => new Date(p.fecha) < hasta) : carga.pedidos;
    }, [carga, cargando, periodo]);

    const r = useMemo(() => {
        let vendido = 0, neto = 0, prendas = 0, entregado = 0, pedidosValidos = 0, sinStock = 0, cancelados = 0;
        const porPrenda = new Map();
        const porZona = new Map();
        for (const p of pedidos) {
            if (p.estado === 'cancelado') { cancelados++; continue; }
            let cuenta = false;
            for (const l of p.lineas) {
                if (l.estadoTienda === 'sin_stock') { sinStock++; continue; }
                const total = l.precio * l.cantidad;
                vendido += total; neto += l.pago; prendas += l.cantidad; cuenta = true;
                if (p.estado === 'entregado') entregado += l.pago;
                const x = porPrenda.get(l.nombre) || { nombre: l.nombre, cantidad: 0, total: 0 };
                x.cantidad += l.cantidad; x.total += total;
                porPrenda.set(l.nombre, x);
                porZona.set(p.zona, (porZona.get(p.zona) || 0) + total);
            }
            if (cuenta) pedidosValidos++;
        }
        const top = [...porPrenda.values()].sort((a, b) => b.cantidad - a.cantidad || b.total - a.total).slice(0, 5);
        const zonas = [...porZona.entries()].sort((a, b) => b[1] - a[1]);
        return { vendido, neto, comision: vendido - neto, prendas, entregado, pedidosValidos, sinStock, cancelados, top, zonas };
    }, [pedidos]);

    // Días del período (máx. 90 barras para que se lean)
    const dias = useMemo(() => {
        if (periodo === 'hoy') return [];
        const [desde, hasta] = PERIODOS.find(([id]) => id === periodo)[2]();
        const fin = hasta ? new Date(hasta.getTime() - DIA) : inicioDelDia();
        let inicio = periodo === 'todo' && pedidos.length
            ? inicioDelDia(new Date(pedidos[pedidos.length - 1].fecha)) : inicioDelDia(desde);
        if ((fin - inicio) / DIA > 89) inicio = new Date(fin.getTime() - 89 * DIA);
        const lista = [];
        for (let t = inicio.getTime(); t <= fin.getTime(); t += DIA) lista.push({ fecha: new Date(t), total: 0, pedidos: 0 });
        for (const p of pedidos) {
            const i = Math.round((inicioDelDia(new Date(p.fecha)) - inicio) / DIA);
            if (!lista[i]) continue;
            const total = p.lineas.filter((l) => lineaVendida(p, l)).reduce((a, l) => a + l.precio * l.cantidad, 0);
            if (total > 0) { lista[i].total += total; lista[i].pedidos++; }
        }
        return lista;
    }, [pedidos, periodo]);

    const historial = pedidos.filter((p) =>
        (filtroEstado === 'todos' || p.estado === filtroEstado) &&
        (!busqueda.trim() || `${p.codigo} ${p.cliente} ${p.lineas.map((l) => l.nombre).join(' ')}`.toLowerCase().includes(busqueda.trim().toLowerCase())));
    const visibles = verTodo ? historial : historial.slice(0, 15);
    const bs = (n) => { const v = toBs(n); return v != null ? `Bs ${formatBs(v)} hoy` : null; };

    if (!store) return null;

    return (
        <div className="space-y-4">
            {/* Período */}
            <div className="flex gap-1.5 overflow-x-auto tira -mx-1 px-1">
                {PERIODOS.map(([id, etiqueta]) => (
                    <button key={id} onClick={() => { setPeriodo(id); setVerTodo(false); }}
                        className={`shrink-0 px-3.5 py-2 rounded-full text-xs font-bold border transition ${periodo === id ? 'bg-gray-900 text-white border-gray-900' : 'bg-white text-gray-600 border-gray-200 hover:border-gray-400'}`}>
                        {etiqueta}
                    </button>
                ))}
            </div>

            {carga.error && <p className="text-sm font-bold text-red-500">{carga.error}</p>}
            {cargando && <p className="text-xs font-bold text-gray-400">Cargando ventas…</p>}

            {!cargando && (
                <>
                    {/* Resumen */}
                    <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
                        <Tarjeta titulo="Vendido" valor={usd(r.vendido)} detalle={bs(r.vendido)} />
                        <Tarjeta titulo="Te corresponde" valor={usd(r.neto)} detalle={r.comision > 0 ? `Comisión del marketplace: ${usd(r.comision)}` : 'Sin comisión (período gratis)'} />
                        <Tarjeta titulo="Ya entregado" valor={usd(r.entregado)} detalle="De lo que te corresponde" />
                        <Tarjeta titulo="Pedidos" valor={r.pedidosValidos} detalle={r.cancelados ? `${r.cancelados} cancelado${r.cancelados === 1 ? '' : 's'}` : null} />
                        <Tarjeta titulo="Prendas vendidas" valor={r.prendas} detalle={r.sinStock ? `${r.sinStock} sin stock al pedir` : null} />
                        <Tarjeta titulo="Ticket promedio" valor={r.pedidosValidos ? usd(r.vendido / r.pedidosValidos) : '—'} detalle="Por pedido" />
                    </div>

                    {dias.length > 1 && <BarrasPorDia dias={dias} />}

                    <div className="grid sm:grid-cols-2 gap-3">
                        {/* Más vendidas */}
                        <div className="bg-white border border-gray-100 rounded-2xl p-4">
                            <p className="text-sm font-black text-gray-900 mb-2">Prendas más vendidas</p>
                            {r.top.length === 0 ? <p className="text-xs text-gray-400">Todavía no hay ventas en este período.</p> : (
                                <ol className="space-y-2">
                                    {r.top.map((x, i) => (
                                        <li key={x.nombre} className="flex items-center gap-3 text-sm">
                                            <span className="w-5 text-gray-400 font-bold tabular-nums">{i + 1}</span>
                                            <span className="flex-1 min-w-0 truncate text-gray-900">{x.nombre}</span>
                                            <span className="text-gray-500 tabular-nums">{x.cantidad} u.</span>
                                            <span className="w-20 text-right font-bold tabular-nums">{usd(x.total)}</span>
                                        </li>
                                    ))}
                                </ol>
                            )}
                        </div>
                        {/* Por zona */}
                        <div className="bg-white border border-gray-100 rounded-2xl p-4">
                            <p className="text-sm font-black text-gray-900 mb-2">¿Dónde están tus clientes?</p>
                            {r.zonas.length === 0 ? <p className="text-xs text-gray-400">Sin datos en este período.</p> : (
                                <ul className="space-y-2.5">
                                    {r.zonas.map(([zona, total]) => (
                                        <li key={zona} className="text-sm">
                                            <div className="flex justify-between"><span className="text-gray-900">{nombreZona(zona)}</span><span className="font-bold tabular-nums">{usd(total)}</span></div>
                                            <div className="h-1.5 bg-gray-100 rounded-full mt-1">
                                                <div className="h-full bg-cobalto rounded-full" style={{ width: `${(total / r.vendido) * 100}%` }} />
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>
                    </div>

                    {/* Historial */}
                    <div className="bg-white border border-gray-100 rounded-2xl p-4 space-y-3">
                        <div className="flex flex-wrap items-center gap-2 justify-between">
                            <p className="text-sm font-black text-gray-900">Historial de ventas <span className="text-gray-400 font-bold">({historial.length})</span></p>
                            <button onClick={() => descargarCSV(historial, store.name)} disabled={historial.length === 0}
                                className="text-xs font-bold text-indigo-600 hover:underline disabled:opacity-40">
                                ⬇ Descargar Excel (CSV)
                            </button>
                        </div>
                        <div className="flex gap-2">
                            <input value={busqueda} onChange={(e) => setBusqueda(e.target.value)} placeholder="Buscar código, cliente o prenda"
                                className="flex-1 min-w-0 p-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm outline-none focus:border-indigo-500" />
                            <select value={filtroEstado} onChange={(e) => setFiltroEstado(e.target.value)}
                                className="p-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm">
                                <option value="todos">Todos</option>
                                {ESTADOS_PEDIDO.map((e) => <option key={e.id} value={e.id}>{e.label}</option>)}
                                <option value="cancelado">Cancelado</option>
                            </select>
                        </div>

                        {historial.length === 0 ? <p className="text-xs text-gray-400 py-4 text-center">No hay ventas que coincidan.</p> : (
                            <ul className="divide-y divide-gray-100">
                                {visibles.map((p) => {
                                    // Cancelado: se muestra el monto que tenía, tachado
                                    const total = p.lineas.filter((l) => p.estado === 'cancelado' ? l.estadoTienda !== 'sin_stock' : lineaVendida(p, l))
                                        .reduce((a, l) => a + l.precio * l.cantidad, 0);
                                    return (
                                        <li key={p.codigo} className="py-3">
                                            <div className="flex items-start justify-between gap-3">
                                                <div className="min-w-0">
                                                    <p className="text-sm font-bold text-gray-900">{p.codigo} <span className="font-normal text-gray-500">· {p.cliente || 'Cliente'} · {nombreZona(p.zona)}</span></p>
                                                    <p className="text-[11px] text-gray-500">{fechaHora(p.fecha)} · {p.metodoPago === 'cash' ? 'Efectivo' : 'Pago Móvil'}{p.tasa ? ` · tasa ${formatBs(p.tasa)}` : ''}</p>
                                                </div>
                                                <div className="text-right shrink-0">
                                                    <p className={`text-sm font-black tabular-nums ${p.estado === 'cancelado' ? 'text-gray-400 line-through' : 'text-gray-900'}`}>{usd(total)}</p>
                                                    <p className={`text-[11px] font-bold ${p.estado === 'cancelado' ? 'text-red-500' : p.estado === 'entregado' ? 'text-emerald-600' : 'text-amber-600'}`}>{nombreEstado(p.estado)}</p>
                                                </div>
                                            </div>
                                            <ul className="mt-1.5 space-y-0.5">
                                                {p.lineas.map((l) => (
                                                    <li key={l.id} className={`text-[12px] flex justify-between gap-2 ${l.estadoTienda === 'sin_stock' ? 'text-gray-400 line-through' : 'text-gray-600'}`}>
                                                        <span className="truncate">{l.cantidad} × {l.nombre} · talla {l.talla}</span>
                                                        <span className="tabular-nums shrink-0">{usd(l.precio * l.cantidad)}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </li>
                                    );
                                })}
                            </ul>
                        )}
                        {!verTodo && historial.length > 15 && (
                            <button onClick={() => setVerTodo(true)} className="w-full text-xs font-bold text-indigo-600 hover:underline">
                                Ver las {historial.length} ventas
                            </button>
                        )}
                    </div>
                </>
            )}
        </div>
    );
}
