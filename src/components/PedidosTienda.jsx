// src/components/PedidosTienda.jsx
//
// Pedidos en vivo para la tienda, como la tablet de DoorDash:
//   Nuevo → [Aceptar] o [No la tengo] → Aceptado → [Listo para recoger] → el motorizado pasa.
// Suena, vibra y notifica cuando entra un pedido, aunque la tienda esté en
// otra pestaña del panel.

import { useCallback, useEffect, useRef, useState } from 'react';
import { pedidosDeMiTienda, cambiarEstadoLinea, escucharPedidos, ESTADOS_TIENDA } from '../lib/datos';
import { activarAvisos, avisosActivados, despertarAudio, notificar, sonarAlerta, tituloConAviso } from '../lib/alertas';
import { ZONAS } from '../config/marca';

/** Carga los pedidos de la tienda, los mantiene al día y avisa de los nuevos. */
// eslint-disable-next-line react-refresh/only-export-components
export function usePedidosTienda(storeId) {
    const [estado, setEstado] = useState({ storeId: null, pedidos: [], error: '' });
    const vistos = useRef(null); // ids de líneas ya conocidas (null = primera carga, no avisar)

    const cargar = useCallback(() => {
        if (storeId == null) return;
        pedidosDeMiTienda(storeId)
            .then((pedidos) => {
                const nuevas = pedidos.flatMap((p) => p.lineas.filter((l) => l.estadoTienda === 'nuevo').map((l) => ({ l, p })));
                if (vistos.current) {
                    const recien = nuevas.filter(({ l }) => !vistos.current.has(l.id));
                    if (recien.length > 0) {
                        sonarAlerta();
                        const { p, l } = recien[0];
                        notificar('🛍️ ¡Pedido nuevo!', `${p.codigo}: ${l.cantidad} × ${l.nombre} (talla ${l.talla})`);
                    }
                }
                vistos.current = new Set(pedidos.flatMap((p) => p.lineas.map((l) => l.id)));
                tituloConAviso(nuevas.length);
                setEstado({ storeId, pedidos, error: '' });
            })
            .catch(() => setEstado((e) => ({ ...e, storeId, error: 'No se pudieron cargar los pedidos. Revisa tu conexión.' })));
    }, [storeId]);

    useEffect(() => {
        vistos.current = null;
        cargar();
        const dejar = escucharPedidos(storeId, cargar);
        return () => { dejar(); tituloConAviso(0); };
    }, [storeId, cargar]);

    const pedidos = estado.storeId === storeId ? estado.pedidos : [];
    const nuevos = pedidos.reduce((n, p) => n + p.lineas.filter((l) => l.estadoTienda === 'nuevo').length, 0);
    return { pedidos, nuevos, error: estado.error, recargar: cargar };
}

function BotonAvisos() {
    const [activos, setActivos] = useState(avisosActivados);
    const [mensaje, setMensaje] = useState('');
    if (activos && !mensaje) return null;
    return (
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-3 flex items-center gap-3">
            <p className="text-xs text-amber-900 flex-1">
                {mensaje || 'Activa los avisos para que suene cuando entre un pedido. Deja este panel abierto en tu teléfono o computadora.'}
            </p>
            {!activos && (
                <button
                    onClick={async () => {
                        const permiso = await activarAvisos({ probar: true });
                        setActivos(true);
                        setMensaje(permiso === 'denied'
                            ? 'Sonido activado. Las notificaciones están bloqueadas: actívalas en los ajustes del navegador.'
                            : '¡Listo! Así suena un pedido nuevo.');
                        setTimeout(() => setMensaje(''), 5000);
                    }}
                    className="bg-amber-500 text-white text-xs font-black px-3 py-2 rounded-xl shrink-0"
                >
                    🔔 Activar avisos
                </button>
            )}
        </div>
    );
}

const minutosDesde = (fecha) => Math.max(0, Math.round((Date.now() - new Date(fecha).getTime()) / 60000));

export default function PedidosTienda({ pedidos, error, recargar }) {
    const [ocupado, setOcupado] = useState(null);
    const [verTodos, setVerTodos] = useState(false);

    // Los sonidos del navegador se desbloquean al primer toque; tras recargar la
    // página hay que volver a «despertarlos» con cualquier toque en el panel.
    useEffect(() => {
        if (!avisosActivados()) return;
        const despertar = () => despertarAudio();
        window.addEventListener('pointerdown', despertar, { once: true });
        return () => window.removeEventListener('pointerdown', despertar);
    }, []);

    const responder = async (linea, estado) => {
        if (estado === 'sin_stock' && !window.confirm(`¿No tienes «${linea.nombre}» talla ${linea.talla}? Avisaremos al cliente.`)) return;
        setOcupado(linea.id);
        try {
            await cambiarEstadoLinea(linea.id, estado);
            recargar();
        } catch {
            window.alert('No se pudo guardar. Revisa tu conexión e inténtalo de nuevo.');
        } finally {
            setOcupado(null);
        }
    };

    const activos = pedidos.filter((p) => !['entregado', 'cancelado'].includes(p.estado)
        && p.lineas.some((l) => l.estadoTienda !== 'sin_stock'));
    const lista = verTodos ? pedidos : activos;
    const ganadoMes = pedidos
        .filter((p) => p.estado === 'entregado' && new Date(p.fecha).getMonth() === new Date().getMonth())
        .reduce((a, p) => a + p.lineas.filter((l) => l.estadoTienda !== 'sin_stock').reduce((b, l) => b + l.pago, 0), 0);

    return (
        <div className="space-y-3">
            <BotonAvisos />

            <div className="flex items-center justify-between gap-2">
                <p className="text-[11px] text-gray-500">
                    Vendido este mes (entregado): <b className="text-gray-900">${ganadoMes.toFixed(2)}</b>
                </p>
                <button onClick={() => setVerTodos(!verTodos)} className="text-[11px] font-bold text-indigo-600 underline">
                    {verTodos ? 'Ver solo activos' : 'Ver historial'}
                </button>
            </div>

            {error && <p className="text-xs font-bold text-rose-600">{error}</p>}
            {lista.length === 0 && !error && (
                <div className="text-center py-10 space-y-1">
                    <p className="text-3xl">🛵</p>
                    <p className="text-xs font-bold text-gray-400">
                        {verTodos ? 'Todavía no tienes pedidos.' : 'Sin pedidos activos. Cuando entre uno, sonará aquí.'}
                    </p>
                </div>
            )}

            {lista.map((p) => {
                const hayNuevas = p.lineas.some((l) => l.estadoTienda === 'nuevo');
                const totalPago = p.lineas.filter((l) => l.estadoTienda !== 'sin_stock').reduce((a, l) => a + l.pago, 0);
                return (
                    <article key={p.codigo}
                        className={`bg-white rounded-2xl p-4 space-y-3 border-2 ${hayNuevas ? 'border-rose-400 shadow-lg shadow-rose-100' : 'border-gray-100'}`}>
                        <div className="flex items-start justify-between gap-2">
                            <div>
                                <p className="font-black tracking-widest text-gray-900">{p.codigo}</p>
                                <p className="text-[11px] text-gray-500">
                                    {p.cliente || 'Cliente'} · {ZONAS.find((z) => z.id === p.zona)?.nombre || p.zona} · hace {minutosDesde(p.fecha)} min
                                </p>
                            </div>
                            <div className="text-right">
                                <p className="text-[10px] uppercase tracking-wider text-gray-400 font-bold">Recibes</p>
                                <p className="text-base font-black text-emerald-700">${totalPago.toFixed(2)}</p>
                            </div>
                        </div>

                        {p.lineas.map((l) => {
                            const est = ESTADOS_TIENDA[l.estadoTienda] || ESTADOS_TIENDA.nuevo;
                            return (
                                <div key={l.id} className={`rounded-xl bg-gray-50 p-3 space-y-2 ${ocupado === l.id ? 'opacity-50' : ''}`}>
                                    <div className="flex items-start justify-between gap-2 text-xs">
                                        <p className="font-bold text-gray-900">{l.cantidad} × {l.nombre} · talla <b>{l.talla}</b></p>
                                        <span className={`shrink-0 text-[10px] font-black px-2 py-0.5 rounded-full ${est.color}`}>{est.label}</span>
                                    </div>
                                    {l.estadoTienda === 'nuevo' && (
                                        <div className="flex gap-2">
                                            <button disabled={!!ocupado} onClick={() => responder(l, 'aceptado')}
                                                className="flex-[2] bg-emerald-600 text-white text-xs font-black py-2.5 rounded-xl">
                                                ✓ Aceptar
                                            </button>
                                            <button disabled={!!ocupado} onClick={() => responder(l, 'sin_stock')}
                                                className="flex-1 bg-white border border-gray-200 text-gray-600 text-xs font-black py-2.5 rounded-xl">
                                                No la tengo
                                            </button>
                                        </div>
                                    )}
                                    {l.estadoTienda === 'aceptado' && (
                                        <button disabled={!!ocupado} onClick={() => responder(l, 'listo')}
                                            className="w-full bg-gray-900 text-white text-xs font-black py-2.5 rounded-xl">
                                            📦 Ya está empaquetada: lista para recoger
                                        </button>
                                    )}
                                    {l.estadoTienda === 'listo' && (
                                        <p className="text-[11px] text-emerald-700 font-bold">El motorizado pasará a buscarla. Ten a mano el código {p.codigo}.</p>
                                    )}
                                </div>
                            );
                        })}
                    </article>
                );
            })}
        </div>
    );
}
