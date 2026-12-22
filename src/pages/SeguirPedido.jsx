// src/pages/SeguirPedido.jsx
// El cliente consulta el estado de su pedido con el código + su teléfono.
// Mientras el pedido está en curso, la página se actualiza sola cada 20 s.

import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { buscarPedido, ESTADOS_PEDIDO } from '../lib/datos';
import { useCatalogo } from '../context/CatalogoContext';

export default function SeguirPedido() {
    const [params] = useSearchParams();
    const { tiendaPorId } = useCatalogo();
    const [codigo, setCodigo] = useState(params.get('codigo') || '');
    const [telefono, setTelefono] = useState('');
    const [pedido, setPedido] = useState(null);
    const [mensaje, setMensaje] = useState('');
    const [buscando, setBuscando] = useState(false);

    const buscar = async (e) => {
        e.preventDefault();
        setBuscando(true);
        setMensaje('');
        try {
            const p = await buscarPedido(codigo, telefono);
            setPedido(p);
            if (!p) setMensaje('No encontramos un pedido con ese código y teléfono.');
        } catch {
            setMensaje('No pudimos consultar el pedido. Intenta de nuevo.');
        } finally {
            setBuscando(false);
        }
    };

    // Seguimiento en vivo hasta que se entregue o se cancele
    const enCurso = pedido && !['entregado', 'cancelado'].includes(pedido.estado);
    useEffect(() => {
        if (!enCurso) return;
        const id = setInterval(() => {
            buscarPedido(codigo, telefono).then((p) => { if (p) setPedido(p); }).catch(() => {});
        }, 20000);
        return () => clearInterval(id);
    }, [enCurso, codigo, telefono]);

    const indice = pedido ? ESTADOS_PEDIDO.findIndex((s) => s.id === pedido.estado) : -1;
    const tiendasDelPedido = pedido ? [...new Set(pedido.lineas.map((l) => l.storeId))].map(tiendaPorId).filter(Boolean) : [];
    const input = 'w-full p-3 rounded-xl border border-gray-200 focus:outline-none focus:border-indigo-500 bg-gray-50 text-sm';

    return (
        <div className="max-w-lg mx-auto px-4 py-8 sm:py-12 space-y-6">
            <div>
                <h1 className="titular text-5xl">Sigue tu pedido</h1>
                <p className="text-xs text-gray-500 mt-1">Usa el código que recibiste al confirmar tu compra.</p>
            </div>

            <form onSubmit={buscar} className="bg-white border border-gray-200 rounded-3xl p-5 space-y-3">
                <input className={`${input} uppercase tracking-widest font-black`} required placeholder="Código (ej. K7Q-4M2)"
                    value={codigo} onChange={(e) => setCodigo(e.target.value)} />
                <input className={input} required type="tel" placeholder="Teléfono con el que pediste"
                    value={telefono} onChange={(e) => setTelefono(e.target.value)} />
                <button disabled={buscando} className="w-full bg-black text-white text-sm font-black py-3 rounded-xl disabled:opacity-60">
                    {buscando ? 'Buscando…' : 'Consultar'}
                </button>
                {mensaje && <p className="text-xs font-bold text-rose-600">{mensaje}</p>}
            </form>

            {pedido && (
                <div className="bg-white border border-gray-200 rounded-3xl p-5 space-y-5">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-lg font-black tracking-widest">{pedido.codigo}</p>
                            {enCurso && <p className="text-[10px] font-bold text-emerald-600">● Se actualiza solo</p>}
                        </div>
                        <p className="text-sm font-black">${Number(pedido.total).toFixed(2)}</p>
                    </div>

                    {pedido.estado === 'cancelado' ? (
                        <p className="text-sm font-bold text-rose-600 bg-rose-50 rounded-xl p-3">
                            Este pedido fue cancelado. Si tienes dudas, escríbenos por WhatsApp.
                        </p>
                    ) : (
                        <ol className="space-y-3">
                            {ESTADOS_PEDIDO.map((s, i) => (
                                <li key={s.id} className="flex gap-3">
                                    <span className={`w-6 h-6 shrink-0 rounded-full flex items-center justify-center text-[11px] font-black ${i <= indice ? 'bg-emerald-500 text-white' : 'bg-gray-100 text-gray-400'}`}>
                                        {i < indice ? '✓' : i + 1}
                                    </span>
                                    <div>
                                        <p className={`text-sm font-black ${i <= indice ? 'text-gray-900' : 'text-gray-400'}`}>{s.label}</p>
                                        {i === indice && <p className="text-xs text-gray-500">{s.detalle}</p>}
                                    </div>
                                </li>
                            ))}
                        </ol>
                    )}

                    <ul className="border-t border-gray-100 pt-3 space-y-1 text-xs text-gray-600">
                        {pedido.lineas.map((l, i) => (
                            <li key={i}>{l.cantidad} × {l.nombre} · talla {l.talla}</li>
                        ))}
                    </ul>

                    {pedido.estado === 'entregado' && tiendasDelPedido.length > 0 && (
                        <div className="bg-amber-50 border border-amber-100 rounded-2xl p-3 space-y-2">
                            <p className="text-xs font-black text-amber-900">¿Qué tal tu compra? Tu reseña ayuda a otras personas:</p>
                            <div className="flex flex-wrap gap-2">
                                {tiendasDelPedido.map((t) => (
                                    <Link key={t.id} to={`/tienda/${t.slug}`}
                                        className="text-xs font-bold bg-white border border-amber-200 px-3 py-1.5 rounded-lg">
                                        ★ Reseñar {t.name}
                                    </Link>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
