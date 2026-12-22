// src/components/Resenas.jsx
//
// Reseñas de una tienda. Solo puede escribir quien compró: se pide el código
// del pedido y el teléfono con el que se hizo.

import { useEffect, useState } from 'react';
import { cargarResenas, crearResena } from '../lib/datos';
import { useCatalogo } from '../context/CatalogoContext';

function Estrellas({ valor, tamano = 'text-sm' }) {
    return (
        <span className={`${tamano} tracking-tight`} aria-label={`${valor} de 5 estrellas`}>
            {[1, 2, 3, 4, 5].map((n) => (
                <span key={n} className={n <= Math.round(valor) ? 'text-amber-400' : 'text-gray-200'}>★</span>
            ))}
        </span>
    );
}

export default function Resenas({ store }) {
    const { recargar } = useCatalogo();
    const [resenas, setResenas] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [abierto, setAbierto] = useState(false);
    const [form, setForm] = useState({ codigo: '', telefono: '', autor: '', rating: 5, comentario: '' });
    const [error, setError] = useState('');
    const [enviando, setEnviando] = useState(false);
    const [gracias, setGracias] = useState(false);

    useEffect(() => {
        let activo = true;
        cargarResenas(store.id)
            .then((r) => { if (activo) setResenas(r); })
            .catch(() => { if (activo) setResenas([]); })
            .finally(() => { if (activo) setCargando(false); });
        return () => { activo = false; };
    }, [store.id]);

    const promedio = resenas.length ? resenas.reduce((a, r) => a + r.rating, 0) / resenas.length : null;
    const distribucion = [5, 4, 3, 2, 1].map((n) => ({
        n,
        cantidad: resenas.filter((r) => r.rating === n).length,
    }));

    const enviar = async (e) => {
        e.preventDefault();
        setError('');
        if (form.comentario.trim().length < 10) {
            setError('Cuéntanos un poco más (mínimo 10 caracteres).');
            return;
        }
        setEnviando(true);
        try {
            await crearResena({ storeId: store.id, ...form });
            setResenas(await cargarResenas(store.id));
            recargar(); // actualiza el promedio en tarjetas y cabecera
            setGracias(true);
            setAbierto(false);
            setForm({ codigo: '', telefono: '', autor: '', rating: 5, comentario: '' });
        } catch (err) {
            setError(err.message || 'No se pudo publicar la reseña.');
        } finally {
            setEnviando(false);
        }
    };

    const input = 'w-full p-3 rounded-xl border border-gray-200 focus:outline-none focus:border-indigo-500 text-gray-900 bg-gray-50 text-xs';

    return (
        <section className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Resumen */}
                <div className="bg-white border border-gray-200 rounded-3xl p-5 text-center space-y-2">
                    <p className="text-4xl font-black text-gray-900">{promedio != null ? promedio.toFixed(1) : '—'}</p>
                    <Estrellas valor={promedio || 0} tamano="text-xl" />
                    <p className="text-xs text-gray-500 font-bold">
                        {resenas.length === 0 ? 'Todavía sin reseñas' : `${resenas.length} reseña${resenas.length === 1 ? '' : 's'} de compras verificadas`}
                    </p>
                    <div className="space-y-1 pt-2">
                        {distribucion.map(({ n, cantidad }) => (
                            <div key={n} className="flex items-center gap-2 text-[11px] text-gray-500 font-bold">
                                <span className="w-3">{n}</span>
                                <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                                    <div
                                        className="h-full bg-amber-400"
                                        style={{ width: resenas.length ? `${(cantidad / resenas.length) * 100}%` : 0 }}
                                    />
                                </div>
                                <span className="w-4 text-right">{cantidad}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Lista */}
                <div className="md:col-span-2 space-y-3">
                    {gracias && (
                        <div className="bg-emerald-50 border border-emerald-100 text-emerald-800 text-xs font-bold rounded-2xl p-3">
                            ¡Gracias! Tu reseña ya está publicada.
                        </div>
                    )}

                    {!abierto ? (
                        <button
                            onClick={() => { setAbierto(true); setGracias(false); }}
                            className="w-full bg-black text-white text-xs font-black py-3 rounded-2xl hover:bg-gray-800 transition"
                        >
                            ✍️ ¿Compraste aquí? Deja tu reseña
                        </button>
                    ) : (
                        <form onSubmit={enviar} className="bg-white border border-gray-200 rounded-3xl p-5 space-y-3">
                            <p className="text-xs text-gray-500">
                                Solo publican reseñas clientes que compraron. Usa el código que recibiste al hacer tu pedido.
                            </p>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                <input className={`${input} uppercase`} required placeholder="Código del pedido (ej. K7Q-4M2)"
                                    value={form.codigo} onChange={(e) => setForm({ ...form, codigo: e.target.value })} />
                                <input className={input} required type="tel" placeholder="Teléfono del pedido"
                                    value={form.telefono} onChange={(e) => setForm({ ...form, telefono: e.target.value })} />
                            </div>
                            <input className={input} placeholder="Tu nombre (como quieres que aparezca)"
                                value={form.autor} onChange={(e) => setForm({ ...form, autor: e.target.value })} />
                            <div className="flex items-center gap-1">
                                {[1, 2, 3, 4, 5].map((n) => (
                                    <button key={n} type="button" onClick={() => setForm({ ...form, rating: n })}
                                        className={`text-2xl ${n <= form.rating ? 'text-amber-400' : 'text-gray-200'}`}
                                        aria-label={`${n} estrellas`}>★</button>
                                ))}
                            </div>
                            <textarea className={input} rows={3} required placeholder="¿Qué tal la calidad, la talla y la atención?"
                                value={form.comentario} onChange={(e) => setForm({ ...form, comentario: e.target.value })} />
                            {error && <p className="text-xs font-bold text-rose-600">{error}</p>}
                            <div className="flex gap-2">
                                <button type="button" onClick={() => setAbierto(false)}
                                    className="flex-1 text-xs font-bold text-gray-500 bg-gray-100 rounded-xl py-3">Cancelar</button>
                                <button type="submit" disabled={enviando}
                                    className="flex-[2] text-xs font-black text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl py-3 disabled:opacity-60">
                                    {enviando ? 'Publicando…' : 'Publicar reseña'}
                                </button>
                            </div>
                        </form>
                    )}

                    {cargando ? (
                        <p className="text-xs text-gray-400 font-bold p-4">Cargando reseñas…</p>
                    ) : resenas.length === 0 ? (
                        <div className="bg-white border border-dashed border-gray-200 rounded-3xl p-6 text-center">
                            <p className="text-sm font-bold text-gray-500">Sé la primera persona en reseñar a {store.name}.</p>
                        </div>
                    ) : (
                        resenas.map((r) => (
                            <article key={r.id} className="bg-white border border-gray-200 rounded-2xl p-4 space-y-1.5">
                                <div className="flex items-center justify-between gap-2">
                                    <p className="text-xs font-black text-gray-900">{r.autor}</p>
                                    <Estrellas valor={r.rating} />
                                </div>
                                <p className="text-xs text-gray-600 leading-relaxed">{r.comentario}</p>
                                <p className="text-[10px] text-gray-400 font-bold">
                                    ✓ Compra verificada · {new Date(r.fecha).toLocaleDateString('es-VE', { day: 'numeric', month: 'short', year: 'numeric' })}
                                </p>
                            </article>
                        ))
                    )}
                </div>
            </div>
        </section>
    );
}
