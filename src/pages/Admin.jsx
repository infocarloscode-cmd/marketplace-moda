// src/pages/Admin.jsx
//
// Panel de operación del marketplace (solo administradores, ver AccesoPanel):
//  - Pedidos: pendiente → confirmado (la tienda tiene la prenda) → en_camino → entregado.
//  - Prendas por aprobar: control de calidad antes de publicar (nada de Shein/Temu).
//  - Tiendas nuevas: solicitudes del formulario «Vende con nosotros».

import { useEffect, useRef, useState } from 'react';
import {
    listarPedidos, cambiarEstadoPedido, listarPendientes, moderarProducto, listarSolicitudes, stockTotal,
    escucharPedidos, cargarContactosTiendas, ESTADOS_TIENDA,
} from '../lib/datos';
import { activarAvisos, avisosActivados, notificar, sonarAlerta } from '../lib/alertas';
import { useCatalogo } from '../context/CatalogoContext';
import { useSesion } from '../context/SesionContext';
import { ZONAS } from '../config/marca';

const ESTADOS = [
    { id: 'pendiente', label: 'Pendiente', color: 'bg-amber-100 text-amber-800' },
    { id: 'confirmado', label: 'Confirmado', color: 'bg-sky-100 text-sky-800' },
    { id: 'en_camino', label: 'En camino', color: 'bg-indigo-100 text-indigo-800' },
    { id: 'entregado', label: 'Entregado', color: 'bg-emerald-100 text-emerald-800' },
    { id: 'cancelado', label: 'Cancelado', color: 'bg-gray-200 text-gray-600' },
];
const SIGUIENTE = { pendiente: 'confirmado', confirmado: 'en_camino', en_camino: 'entregado' };

const wa = (tel, texto) => `https://wa.me/${String(tel).replace(/\D/g, '').replace(/^0/, '58')}?text=${encodeURIComponent(texto)}`;

function PanelPedidos() {
    const { tiendaPorId, recargar, modoDemo } = useCatalogo();
    const [pedidos, setPedidos] = useState([]);
    const [filtro, setFiltro] = useState('activos');
    const [error, setError] = useState('');
    const [version, setVersion] = useState(0);
    const [contactos, setContactos] = useState({});
    const conocidos = useRef(null); // códigos ya vistos (null = primera carga, no avisar)
    const [avisos, setAvisos] = useState(avisosActivados);

    // En vivo: cualquier pedido nuevo o respuesta de una tienda recarga la lista
    useEffect(() => escucharPedidos(null, () => setVersion((v) => v + 1)), []);
    useEffect(() => {
        cargarContactosTiendas().then(setContactos).catch(() => {});
    }, []);

    useEffect(() => {
        let activo = true;
        listarPedidos()
            .then((p) => {
                if (!activo) return;
                if (conocidos.current) {
                    const nuevo = p.find((x) => !conocidos.current.has(x.codigo));
                    if (nuevo) {
                        sonarAlerta();
                        notificar('🧾 Pedido nuevo', `${nuevo.codigo} · ${nuevo.total.toFixed(2)} $ · ${nuevo.cliente?.nombre || ''}`);
                    }
                }
                conocidos.current = new Set(p.map((x) => x.codigo));
                setPedidos(p);
            })
            .catch((e) => { if (activo) setError(e.message || 'No se pudieron cargar los pedidos (¿sesión de administrador?)'); });
        return () => { activo = false; };
    }, [version]);

    const mover = async (codigo, estado) => {
        if (estado === 'cancelado' && !window.confirm(`¿Cancelar el pedido ${codigo}? El stock vuelve a la tienda.`)) return;
        await cambiarEstadoPedido(codigo, estado);
        setVersion((v) => v + 1);
        recargar();
    };

    const visibles = pedidos.filter((p) =>
        filtro === 'todos' ? true : filtro === 'activos' ? !['entregado', 'cancelado'].includes(p.estado) : p.estado === filtro);

    const vendidoHoy = pedidos
        .filter((p) => p.estado !== 'cancelado' && new Date(p.fecha).toDateString() === new Date().toDateString())
        .reduce((a, p) => a + p.subtotal, 0);

    return (
        <div className="space-y-5">
            <div className="flex items-end justify-end gap-3 flex-wrap">
                <div className="text-right">
                    <p className="text-[10px] font-black uppercase tracking-wider text-gray-400">Vendido hoy (prendas)</p>
                    <p className="text-xl font-black">${vendidoHoy.toFixed(2)}</p>
                </div>
            </div>

            {!avisos && (
                <button onClick={async () => { await activarAvisos({ probar: true }); setAvisos(true); }}
                    className="w-full bg-amber-50 border border-amber-200 text-amber-900 text-xs font-bold rounded-xl p-3">
                    🔔 Activar sonido y notificaciones de pedidos nuevos
                </button>
            )}
            {!modoDemo && (
                <p className="text-[11px] text-gray-500 bg-gray-100 rounded-xl p-3">
                    Solo las cuentas de administrador ven los pedidos (seguridad de la base de datos).
                </p>
            )}

            <div className="flex gap-2 overflow-x-auto pb-1">
                {[['activos', 'Activos'], ...ESTADOS.map((e) => [e.id, e.label]), ['todos', 'Todos']].map(([id, label]) => (
                    <button key={id} onClick={() => setFiltro(id)}
                        className={`shrink-0 px-3 py-1.5 rounded-xl text-xs font-bold border ${filtro === id ? 'bg-black text-white border-black' : 'bg-white text-gray-600 border-gray-200'}`}>
                        {label} ({id === 'todos' ? pedidos.length : id === 'activos'
                            ? pedidos.filter((p) => !['entregado', 'cancelado'].includes(p.estado)).length
                            : pedidos.filter((p) => p.estado === id).length})
                    </button>
                ))}
            </div>

            {error && <p className="text-xs font-bold text-rose-600">{error}</p>}
            {visibles.length === 0 && !error && (
                <p className="text-center text-sm font-bold text-gray-400 py-12">No hay pedidos en esta vista.</p>
            )}

            {visibles.map((p) => {
                const est = ESTADOS.find((e) => e.id === p.estado) || ESTADOS[0];
                const zona = ZONAS.find((z) => z.id === p.zona);
                // Agrupa las prendas por tienda para coordinar la recogida
                const porTienda = Object.values(p.lineas.reduce((acc, l) => {
                    (acc[l.storeId] ||= { tienda: tiendaPorId(l.storeId), lineas: [] }).lineas.push(l);
                    return acc;
                }, {}));

                return (
                    <article key={p.codigo} className="bg-white border border-gray-200 rounded-2xl p-4 space-y-3">
                        <div className="flex items-start justify-between gap-2">
                            <div>
                                <p className="font-black tracking-widest">{p.codigo}</p>
                                <p className="text-[11px] text-gray-500">
                                    {new Date(p.fecha).toLocaleString('es-VE', { dateStyle: 'short', timeStyle: 'short' })} · {zona?.nombre || p.zona} ·{' '}
                                    {p.metodoPago === 'transfer' ? 'Pago Móvil' : 'Efectivo'}
                                </p>
                            </div>
                            <div className="text-right">
                                <span className={`text-[10px] font-black px-2 py-0.5 rounded-full ${est.color}`}>{est.label}</span>
                                <p className="text-sm font-black mt-1">${p.total.toFixed(2)}</p>
                            </div>
                        </div>

                        <div className="text-xs bg-gray-50 rounded-xl p-3 space-y-0.5">
                            <p className="font-bold">{p.cliente?.nombre}</p>
                            <p className="text-gray-500">{p.cliente?.direccion}</p>
                            <a className="text-emerald-700 font-bold" target="_blank" rel="noreferrer"
                                href={wa(p.cliente?.telefono || p.telefono, `Hola ${p.cliente?.nombre || ''}, te escribimos por tu pedido ${p.codigo}.`)}>
                                💬 Escribir al cliente
                            </a>
                        </div>

                        {porTienda.map(({ tienda, lineas }) => {
                            const storeId = lineas[0].storeId;
                            const nombreTienda = tienda?.name || `Tienda ${storeId}`;
                            const pagoTienda = lineas
                                .filter((l) => l.estadoTienda !== 'sin_stock')
                                .reduce((a, l) => a + (l.pago ?? l.precio * l.cantidad), 0);
                            const telTienda = contactos[storeId];
                            const resumen = lineas.map((l) => `${l.cantidad} × ${l.nombre} talla ${l.talla}`).join(', ');
                            return (
                                <div key={storeId} className="border border-gray-100 rounded-xl p-3 text-xs space-y-1.5">
                                    <div className="flex justify-between gap-2">
                                        <p className="font-black">{nombreTienda}</p>
                                        <p className="text-gray-500">Se le paga <b className="text-gray-900">${pagoTienda.toFixed(2)}</b></p>
                                    </div>
                                    {lineas.map((l, i) => {
                                        const est = ESTADOS_TIENDA[l.estadoTienda] || ESTADOS_TIENDA.nuevo;
                                        return (
                                            <div key={i} className="flex justify-between gap-2 text-gray-600">
                                                <p>{l.cantidad} × {l.nombre} · talla {l.talla}</p>
                                                <span className={`shrink-0 text-[10px] font-black px-2 py-0.5 rounded-full ${est.color}`}>{est.label}</span>
                                            </div>
                                        );
                                    })}
                                    {telTienda && (
                                        <a className="inline-block text-emerald-700 font-bold" target="_blank" rel="noreferrer"
                                            href={wa(telTienda, `Hola ${nombreTienda}, tienes un pedido nuevo (${p.codigo}): ${resumen}. Confírmalo en tu panel, por favor.`)}>
                                            💬 Avisar a la tienda
                                        </a>
                                    )}
                                </div>
                            );
                        })}

                        {SIGUIENTE[p.estado] || p.estado === 'pendiente' ? (
                            <div className="flex gap-2">
                                {SIGUIENTE[p.estado] && (
                                    <button onClick={() => mover(p.codigo, SIGUIENTE[p.estado])}
                                        className="flex-[2] bg-black text-white text-xs font-black py-2.5 rounded-xl">
                                        Marcar «{ESTADOS.find((e) => e.id === SIGUIENTE[p.estado]).label}»
                                    </button>
                                )}
                                <button onClick={() => mover(p.codigo, 'cancelado')}
                                    className="flex-1 bg-rose-50 text-rose-700 text-xs font-black py-2.5 rounded-xl">
                                    Cancelar
                                </button>
                            </div>
                        ) : null}
                    </article>
                );
            })}
        </div>
    );
}

// Hook pequeño para cargar una lista y poder recargarla
function useLista(cargar) {
    const [estado, setEstado] = useState({ datos: [], error: '', listo: false });
    const [version, setVersion] = useState(0);
    useEffect(() => {
        let activo = true;
        cargar()
            .then((datos) => { if (activo) setEstado({ datos, error: '', listo: true }); })
            .catch((e) => { if (activo) setEstado({ datos: [], error: e.message || 'Error al cargar', listo: true }); });
        return () => { activo = false; };
    }, [cargar, version]);
    return [estado, () => setVersion((v) => v + 1)];
}

function PanelPrendas() {
    const { tiendaPorId, recargar, modoDemo } = useCatalogo();
    const [{ datos: pendientes, error, listo }, refrescar] = useLista(listarPendientes);
    const [ocupado, setOcupado] = useState(null);

    const decidir = async (id, aprobar) => {
        if (!aprobar && !window.confirm('¿Rechazar esta prenda? La tienda dejará de verla en su panel.')) return;
        setOcupado(id);
        try {
            await moderarProducto(id, aprobar);
            refrescar();
            if (aprobar) recargar();
        } finally {
            setOcupado(null);
        }
    };

    if (modoDemo) {
        return <p className="text-center text-xs font-bold text-gray-400 py-12">En la demo las prendas se publican al momento. Con la base real, aquí llegan para revisarlas.</p>;
    }

    return (
        <div className="space-y-3">
            <p className="text-[11px] text-gray-500 bg-gray-100 rounded-xl p-3">
                Revisa que la foto sea real y de buena calidad, que el precio tenga sentido y que la prenda sea de marca nacional o importada original.
            </p>
            {error && <p className="text-xs font-bold text-rose-600">{error}</p>}
            {listo && !error && pendientes.length === 0 && (
                <p className="text-center text-sm font-bold text-gray-400 py-12">No hay prendas por revisar. 🎉</p>
            )}
            {pendientes.map((p) => (
                <article key={p.id} className={`bg-white border border-gray-200 rounded-2xl p-3 flex gap-3 ${ocupado === p.id ? 'opacity-50' : ''}`}>
                    <img src={p.image} alt={p.name} className="w-20 h-24 rounded-xl object-cover bg-gray-100 shrink-0" />
                    <div className="flex-1 min-w-0 space-y-1 text-xs">
                        <p className="font-black truncate">{p.name}</p>
                        <p className="text-gray-500">{tiendaPorId(p.storeId)?.name || `Tienda ${p.storeId}`} · {p.category} · ${p.price.toFixed(2)}</p>
                        <p className="text-gray-500">{stockTotal(p)} unidades · tallas {p.variants.map((v) => v.size).join(', ')}</p>
                        {p.description && <p className="text-gray-600 line-clamp-2">{p.description}</p>}
                        <div className="flex gap-2 pt-1">
                            <button disabled={!!ocupado} onClick={() => decidir(p.id, true)}
                                className="flex-[2] bg-emerald-600 text-white font-black py-2 rounded-xl">Aprobar</button>
                            <button disabled={!!ocupado} onClick={() => decidir(p.id, false)}
                                className="flex-1 bg-rose-50 text-rose-700 font-black py-2 rounded-xl">Rechazar</button>
                        </div>
                    </div>
                </article>
            ))}
        </div>
    );
}

function PanelSolicitudes() {
    const [{ datos: solicitudes, error, listo }] = useLista(listarSolicitudes);
    return (
        <div className="space-y-3">
            {error && <p className="text-xs font-bold text-rose-600">{error}</p>}
            {listo && !error && solicitudes.length === 0 && (
                <p className="text-center text-sm font-bold text-gray-400 py-12">Todavía no hay solicitudes.</p>
            )}
            {solicitudes.map((s, i) => (
                <article key={i} className="bg-white border border-gray-200 rounded-2xl p-4 text-xs space-y-1">
                    <div className="flex justify-between gap-2">
                        <p className="font-black text-sm">{s.tienda}</p>
                        <p className="text-gray-400">{new Date(s.fecha).toLocaleDateString('es-VE')}</p>
                    </div>
                    <p className="text-gray-600">{s.contacto} · {s.zona} · {s.categoria} · {s.origen}</p>
                    {s.instagram && <p className="text-gray-600">{s.instagram}</p>}
                    {s.mensaje && <p className="text-gray-500 italic">«{s.mensaje}»</p>}
                    <a className="inline-block text-emerald-700 font-bold" target="_blank" rel="noreferrer"
                        href={wa(s.telefono, `Hola ${s.contacto}, gracias por registrar ${s.tienda}. Te escribimos para darte de alta.`)}>
                        💬 Escribir por WhatsApp
                    </a>
                </article>
            ))}
        </div>
    );
}

const PESTANAS = [
    ['pedidos', '🧾 Pedidos'],
    ['prendas', '👗 Por aprobar'],
    ['tiendas', '🏪 Tiendas nuevas'],
];

export default function Admin() {
    const [pestana, setPestana] = useState('pedidos');
    const { usuario, cerrarSesion } = useSesion();

    return (
        <div className="max-w-4xl mx-auto px-4 py-6 space-y-5">
            <div className="flex items-end justify-between gap-3">
                <div>
                    <p className="text-[10px] font-black uppercase tracking-widest text-indigo-600">Administración</p>
                    <h1 className="text-2xl font-black text-gray-900">Operación</h1>
                </div>
                {usuario && <button onClick={cerrarSesion} className="text-xs font-bold text-gray-400 underline">Salir</button>}
            </div>
            <div className="flex bg-gray-100 rounded-2xl p-1 text-xs font-black">
                {PESTANAS.map(([id, label]) => (
                    <button key={id} onClick={() => setPestana(id)}
                        className={`flex-1 py-2.5 rounded-xl transition ${pestana === id ? 'bg-white shadow-sm text-gray-900' : 'text-gray-500'}`}>
                        {label}
                    </button>
                ))}
            </div>
            {pestana === 'pedidos' && <PanelPedidos />}
            {pestana === 'prendas' && <PanelPrendas />}
            {pestana === 'tiendas' && <PanelSolicitudes />}
        </div>
    );
}
