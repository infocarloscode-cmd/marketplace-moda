// src/pages/Dashboard.jsx
//
// Panel de tienda pensado para usarse desde el teléfono:
//  - Pedidos en vivo: suena al entrar uno; Aceptar → Listo para recoger.
//  - Inventario: stock por talla con botones − / + y "Agotar" en un toque.
//  - Publicar prenda: con sus tallas y cantidades.
//  - Tasa de cambio para Pago Móvil.
//
// Con Supabase la tienda entra con un enlace a su correo (ver AccesoPanel) y
// solo ve sus propias tiendas. En modo demo un selector permite probarlas todas.

import { useEffect, useState } from 'react';
import { occasionsList, garmentTypes, styleTypes } from '../data/mockData';
import { useCart } from '../context/CartContext';
import { useCatalogo } from '../context/CatalogoContext';
import { useSesion } from '../context/SesionContext';
import { actualizarStock, cargarInventario, crearProducto, stockTotal, subirFoto, tallasPorCategoria } from '../lib/datos';
import { formatBs } from '../utils/exchangeRate';
import PedidosTienda, { usePedidosTienda } from '../components/PedidosTienda';

const input = 'w-full border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs outline-indigo-600 bg-gray-50 focus:bg-white';

function FilaInventario({ producto, onCambio }) {
    const [guardando, setGuardando] = useState(null);

    const cambiar = async (variante, nuevo) => {
        setGuardando(variante.id);
        try {
            const valor = await actualizarStock(variante.id, nuevo);
            onCambio(producto.id, variante.id, valor);
        } finally {
            setGuardando(null);
        }
    };

    const total = stockTotal(producto);

    return (
        <div className="bg-white border border-gray-100 rounded-2xl p-3 flex gap-3">
            <img src={producto.image} alt={producto.name} loading="lazy"
                className={`w-16 h-20 rounded-xl object-cover shrink-0 ${total === 0 ? 'grayscale opacity-50' : ''}`} />
            <div className="flex-1 min-w-0 space-y-2">
                <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                        <p className="text-xs font-black text-gray-900 truncate">{producto.name}</p>
                        {producto.pendiente && (
                            <p className="text-[10px] font-black text-amber-700">⏳ Esperando aprobación</p>
                        )}
                        <p className="text-[11px] text-gray-500 font-bold">${producto.price.toFixed(2)} · {total === 0 ? 'Agotado' : `${total} en stock`}</p>
                    </div>
                    {total > 0 && (
                        <button
                            onClick={() => producto.variants.forEach((v) => v.stock > 0 && cambiar(v, 0))}
                            className="text-[10px] font-black text-rose-600 bg-rose-50 px-2 py-1 rounded-lg shrink-0"
                        >
                            Agotar todo
                        </button>
                    )}
                </div>
                <div className="flex flex-wrap gap-1.5">
                    {producto.variants.map((v) => (
                        <div key={v.id}
                            className={`flex items-center rounded-xl border text-xs font-black ${v.stock === 0 ? 'border-gray-100 bg-gray-50 text-gray-400' : 'border-gray-200 bg-white text-gray-900'} ${guardando === v.id ? 'opacity-50' : ''}`}>
                            <button className="px-2 py-1.5" disabled={v.stock === 0 || guardando}
                                onClick={() => cambiar(v, v.stock - 1)} aria-label={`Restar talla ${v.size}`}>−</button>
                            <span className="px-1 min-w-12 text-center">{v.size}: {v.stock}</span>
                            <button className="px-2 py-1.5" disabled={!!guardando}
                                onClick={() => cambiar(v, v.stock + 1)} aria-label={`Sumar talla ${v.size}`}>+</button>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default function Dashboard() {
    const {
        exchangeRate, exchangeRateStatus, exchangeRateSource, setExchangeRateSource,
        exchangeRateUpdatedAt, manualExchangeRate, setManualExchangeRate, refreshExchangeRate,
    } = useCart();
    const { setProductos } = useCatalogo();
    const { acceso, usuario, cerrarSesion, modoDemo } = useSesion();
    const tiendas = acceso.tiendas;

    const [storeId, setStoreId] = useState(null);
    const activeStore = tiendas.find((t) => t.id === storeId) || tiendas[0] || null;

    // Inventario propio de la tienda (incluye prendas pendientes de aprobación)
    const [inventario, setInventario] = useState({ storeId: null, productos: [], error: '' });
    const [versionInv, setVersionInv] = useState(0);
    const activeId = activeStore?.id ?? null;
    useEffect(() => {
        if (activeId == null) return;
        let activo = true;
        cargarInventario(activeId)
            .then((productos) => { if (activo) setInventario({ storeId: activeId, productos, error: '' }); })
            .catch(() => { if (activo) setInventario({ storeId: activeId, productos: [], error: 'No se pudo cargar tu inventario.' }); });
        return () => { activo = false; };
    }, [activeId, versionInv]);
    const productos = inventario.storeId === activeId ? inventario.productos : [];

    // Pedidos en vivo: se escuchan en cualquier pestaña para que siempre suene
    const pedidosTienda = usePedidosTienda(activeId);
    const [pestana, setPestana] = useState('pedidos');
    const [busqueda, setBusqueda] = useState('');
    const [manualRateInput, setManualRateInput] = useState('');
    const [notification, setNotification] = useState('');

    const prendaVacia = (categoria = 'Camisetas') => ({
        name: '', price: '', description: '', category: categoria, style: 'casual', occasions: [], image: '',
        deliveryExpress: true,
        tallas: Object.fromEntries(tallasPorCategoria(categoria).map((t) => [t, 0])),
    });
    const [nueva, setNueva] = useState(prendaVacia());
    const [subiendoFoto, setSubiendoFoto] = useState(false);

    const elegirFoto = async (e) => {
        const archivo = e.target.files?.[0];
        e.target.value = ''; // permite volver a elegir la misma foto
        if (!archivo) return;
        setSubiendoFoto(true);
        try {
            const url = await subirFoto(activeStore.id, archivo);
            setNueva((n) => ({ ...n, image: url }));
        } catch (err) {
            showNotification(err.message);
        } finally {
            setSubiendoFoto(false);
        }
    };

    const showNotification = (msg) => {
        setNotification(msg);
        setTimeout(() => setNotification(''), 4000);
    };

    // Refleja el cambio de stock en el catálogo sin recargar todo
    const onCambioStock = (productId, variantId, valor) => {
        const aplicar = (lista) => lista.map((p) => p.id !== productId ? p : {
            ...p,
            variants: p.variants.map((v) => v.id === variantId ? { ...v, stock: valor } : v),
        });
        setInventario((inv) => ({ ...inv, productos: aplicar(inv.productos) }));
        setProductos(aplicar); // el catálogo público también refleja el cambio
    };

    const publicar = async (e) => {
        e.preventDefault();
        if (!nueva.image) {
            showNotification('Agrega una foto de la prenda.');
            return;
        }
        const variants = Object.entries(nueva.tallas).map(([size, stock]) => ({ size, color: null, stock: Number(stock) || 0 }));
        if (!variants.some((v) => v.stock > 0)) {
            showNotification('Indica al menos una talla con unidades disponibles.');
            return;
        }
        try {
            const creado = await crearProducto({
                storeId: activeStore.id,
                name: nueva.name.trim(),
                description: nueva.description.trim(),
                price: parseFloat(nueva.price),
                image: nueva.image.trim(),
                category: nueva.category,
                style: nueva.style,
                occasions: nueva.occasions,
                deliveryExpress: nueva.deliveryExpress,
                variants,
            });
            if (creado) setProductos((prev) => [creado, ...prev]);
            setVersionInv((v) => v + 1);
            setNueva(prendaVacia(nueva.category));
            setPestana('inventario');
            showNotification(creado
                ? '¡Prenda publicada en tu catálogo!'
                : 'Prenda enviada. Se publicará cuando el equipo la apruebe.');
        } catch (err) {
            showNotification(`No se pudo publicar: ${err.message}`);
        }
    };

    if (!activeStore) {
        return (
            <div className="max-w-xl mx-4 sm:mx-auto my-16 p-6 sm:p-8 bg-white rounded-3xl border border-gray-200 text-center space-y-3">
                <p className="text-4xl">🏪</p>
                <h1 className="text-xl font-black text-gray-900">Todavía no hay tiendas registradas</h1>
                <p className="text-gray-500 text-xs">Cuando se dé de alta la primera tienda, su panel aparecerá aquí.</p>
            </div>
        );
    }

    const misProductos = productos
        .filter((p) => !busqueda || p.name.toLowerCase().includes(busqueda.toLowerCase()));
    const agotados = misProductos.filter((p) => stockTotal(p) === 0).length;
    const unidades = misProductos.reduce((a, p) => a + stockTotal(p), 0);

    return (
        <div className="space-y-5 pb-16 px-4 sm:px-6 max-w-3xl mx-auto pt-4 sm:pt-6">
            {/* CABECERA */}
            <div className="bg-white border border-gray-100 rounded-3xl p-5 flex items-center gap-4">
                {activeStore.logo && <img src={activeStore.logo} alt="" className="w-12 h-12 rounded-2xl object-cover" />}
                <div className="flex-1 min-w-0">
                    <p className="text-[10px] font-black uppercase tracking-widest text-emerald-600">Panel de tienda</p>
                    <h1 className="text-lg font-black text-gray-900 truncate">{activeStore.name}</h1>
                </div>
                {tiendas.length > 1 && (
                    <select
                        value={activeStore.id}
                        onChange={(e) => setStoreId(tiendas.find((t) => String(t.id) === e.target.value)?.id)}
                        className="max-w-36 bg-gray-50 border border-gray-200 rounded-xl px-2 py-1.5 text-[11px] font-bold"
                        title="Cambiar de tienda"
                    >
                        {tiendas.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
                    </select>
                )}
                {usuario && (
                    <button onClick={cerrarSesion} className="text-[11px] font-bold text-gray-400 underline shrink-0">Salir</button>
                )}
            </div>

            {/* RESUMEN */}
            <div className="grid grid-cols-3 gap-2">
                {[
                    { n: misProductos.length, l: 'Prendas' },
                    { n: unidades, l: 'Unidades' },
                    { n: agotados, l: 'Agotadas', alerta: agotados > 0 },
                ].map((k) => (
                    <div key={k.l} className="bg-white border border-gray-100 rounded-2xl p-3 text-center">
                        <p className={`text-xl font-black ${k.alerta ? 'text-rose-600' : 'text-gray-900'}`}>{k.n}</p>
                        <p className="text-[10px] uppercase tracking-wider text-gray-400 font-bold">{k.l}</p>
                    </div>
                ))}
            </div>

            {notification && (
                <div className="bg-gray-900 text-white p-3 rounded-2xl text-xs font-bold text-center">{notification}</div>
            )}

            {/* PESTAÑAS */}
            <div className="flex bg-gray-100 rounded-2xl p-1 text-xs font-black">
                {[['pedidos', '🛵 Pedidos'], ['inventario', '📦 Stock'], ['publicar', '➕ Publicar'], ['tasa', '💱 Tasa']].map(([id, label]) => (
                    <button key={id} onClick={() => setPestana(id)}
                        className={`relative flex-1 py-2.5 rounded-xl transition ${pestana === id ? 'bg-white shadow-sm text-gray-900' : 'text-gray-500'}`}>
                        {label}
                        {id === 'pedidos' && pedidosTienda.nuevos > 0 && (
                            <span className="absolute -top-1 -right-1 bg-rose-600 text-white text-[10px] font-black min-w-5 h-5 px-1 rounded-full flex items-center justify-center animate-pulse">
                                {pedidosTienda.nuevos}
                            </span>
                        )}
                    </button>
                ))}
            </div>

            {pestana === 'pedidos' && <PedidosTienda {...pedidosTienda} />}

            {pestana === 'inventario' && (
                <div className="space-y-3">
                    <input className={input} placeholder="Buscar en mis prendas…" value={busqueda} onChange={(e) => setBusqueda(e.target.value)} />
                    <p className="text-[11px] text-gray-500">
                        Cuando vendas algo en tu local, réstalo aquí para que nadie compre una prenda que ya no tienes.
                    </p>
                    {inventario.error && <p className="text-xs font-bold text-rose-600">{inventario.error}</p>}
                    {misProductos.length === 0 ? (
                        <p className="text-center text-xs font-bold text-gray-400 py-10">No hay prendas que coincidan.</p>
                    ) : (
                        misProductos.map((p) => <FilaInventario key={p.id} producto={p} onCambio={onCambioStock} />)
                    )}
                </div>
            )}

            {pestana === 'publicar' && (
                <form onSubmit={publicar} className="bg-white border border-gray-100 p-5 rounded-3xl space-y-4">
                    <div>
                        <label className="block text-xs font-extrabold text-gray-700 mb-1">Nombre de la prenda *</label>
                        <input className={input} required placeholder="ej. Bikini Tiro Alto UPF50+"
                            value={nueva.name} onChange={(e) => setNueva({ ...nueva, name: e.target.value })} />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                        <div>
                            <label className="block text-xs font-extrabold text-gray-700 mb-1">Precio ($) *</label>
                            <input className={input} required type="number" min="0.01" step="0.01" placeholder="35.00"
                                value={nueva.price} onChange={(e) => setNueva({ ...nueva, price: e.target.value })} />
                        </div>
                        <div>
                            <label className="block text-xs font-extrabold text-gray-700 mb-1">Categoría</label>
                            <select className={input} value={nueva.category}
                                onChange={(e) => setNueva({
                                    ...nueva,
                                    category: e.target.value,
                                    tallas: Object.fromEntries(tallasPorCategoria(e.target.value).map((t) => [t, 0])),
                                })}>
                                {garmentTypes.filter((g) => g.id !== 'todas').map((g) => <option key={g.id} value={g.id}>{g.name}</option>)}
                            </select>
                        </div>
                    </div>
                    <div>
                        <label className="block text-xs font-extrabold text-gray-700 mb-1">Estilo</label>
                        <select className={input} value={nueva.style} onChange={(e) => setNueva({ ...nueva, style: e.target.value })}>
                            {styleTypes.map((s) => <option key={s.id} value={s.id}>{s.icon} {s.name}</option>)}
                        </select>
                    </div>
                    <div>
                        <p className="block text-xs font-extrabold text-gray-700 mb-1">Foto *</p>
                        <label className={`flex items-center gap-3 border-2 border-dashed rounded-2xl p-3 cursor-pointer ${nueva.image ? 'border-emerald-300 bg-emerald-50' : 'border-gray-200 bg-gray-50'} ${subiendoFoto ? 'opacity-60 pointer-events-none' : ''}`}>
                            {nueva.image
                                ? <img src={nueva.image} alt="Vista previa" className="w-16 h-20 rounded-xl object-cover" />
                                : <span className="w-16 h-20 rounded-xl bg-white border border-gray-200 flex items-center justify-center text-2xl">📷</span>}
                            <span className="text-xs font-bold text-gray-700">
                                {subiendoFoto ? 'Subiendo foto…' : nueva.image ? 'Cambiar foto' : 'Tomar o elegir foto'}
                            </span>
                            <input type="file" accept="image/*" className="sr-only" onChange={elegirFoto} />
                        </label>
                        <p className="text-[10px] text-gray-400 mt-1">Foto real de la prenda, con buena luz y fondo limpio. Nada de fotos sacadas de internet.</p>
                    </div>
                    <div>
                        <label className="block text-xs font-extrabold text-gray-700 mb-1">Descripción</label>
                        <textarea className={input} rows={2} placeholder="Tela, corte, cómo queda…"
                            value={nueva.description} onChange={(e) => setNueva({ ...nueva, description: e.target.value })} />
                    </div>

                    <div>
                        <label className="block text-xs font-extrabold text-gray-700 mb-2">Unidades por talla *</label>
                        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                            {Object.entries(nueva.tallas).map(([talla, cant]) => (
                                <label key={talla} className="bg-gray-50 border border-gray-200 rounded-xl p-2 text-center">
                                    <span className="block text-[11px] font-black text-gray-700">{talla}</span>
                                    <input type="number" min="0" inputMode="numeric" value={cant}
                                        onChange={(e) => setNueva({ ...nueva, tallas: { ...nueva.tallas, [talla]: e.target.value } })}
                                        className="w-full text-center bg-transparent text-sm font-black outline-none" />
                                </label>
                            ))}
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="block text-xs font-extrabold text-gray-700">Ocasiones</label>
                        <div className="flex flex-wrap gap-1.5">
                            {occasionsList.map((occ) => {
                                const sel = nueva.occasions.includes(occ.id);
                                return (
                                    <button key={occ.id} type="button"
                                        onClick={() => setNueva({
                                            ...nueva,
                                            occasions: sel ? nueva.occasions.filter((o) => o !== occ.id) : [...nueva.occasions, occ.id],
                                        })}
                                        className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border ${sel ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-gray-50 text-gray-600 border-gray-200'}`}>
                                        {occ.icon} {occ.name}
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    <button type="submit" disabled={subiendoFoto} className="disabled:opacity-50 w-full bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-sm py-3.5 rounded-2xl transition">
                        Publicar prenda
                    </button>
                    {!modoDemo && (
                        <p className="text-[10px] text-gray-400 text-center">Cada prenda nueva pasa por una revisión rápida de calidad antes de mostrarse.</p>
                    )}
                </form>
            )}

            {pestana === 'tasa' && (
                <div className="bg-white border border-gray-100 p-5 rounded-3xl space-y-4">
                    <div className="flex gap-2">
                        {[['oficial', 'BCV Oficial'], ['paralelo', 'Paralelo']].map(([id, label]) => (
                            <button key={id} type="button"
                                onClick={() => { setManualExchangeRate(null); setExchangeRateSource(id); }}
                                className={`flex-1 py-2 rounded-xl text-xs font-black border transition ${exchangeRateSource === id && !manualExchangeRate ? 'bg-black text-white border-black' : 'bg-white text-gray-600 border-gray-200'}`}>
                                {label}
                            </button>
                        ))}
                    </div>

                    <div className="bg-gray-50 border border-gray-200 rounded-2xl p-4 text-center">
                        {exchangeRateStatus === 'loading' && !manualExchangeRate && <p className="text-xs font-bold text-gray-400">Cargando tasa...</p>}
                        {exchangeRateStatus === 'error' && exchangeRate == null && <p className="text-xs font-bold text-red-500">No se pudo obtener la tasa automática.</p>}
                        {exchangeRate != null && (
                            <>
                                <p className="text-2xl font-black text-gray-900">Bs {formatBs(exchangeRate)}</p>
                                <p className="text-[10px] text-gray-500 font-bold mt-1">
                                    {manualExchangeRate ? 'Tasa manual' : `Fuente: ${exchangeRateSource === 'oficial' ? 'BCV Oficial' : 'Paralelo'}`}
                                    {!manualExchangeRate && exchangeRateUpdatedAt && ` · ${new Date(exchangeRateUpdatedAt).toLocaleDateString('es-VE')}`}
                                </p>
                            </>
                        )}
                    </div>

                    <button type="button" onClick={() => refreshExchangeRate()} className="w-full text-xs font-bold text-indigo-600 hover:underline">
                        ↻ Actualizar tasa ahora
                    </button>

                    <div className="border-t border-gray-100 pt-4 space-y-2">
                        <label className="block text-xs font-extrabold text-gray-700">Fijar tasa propia (opcional)</label>
                        <div className="flex gap-2">
                            <input type="number" step="0.01" placeholder="ej. 180.00" value={manualRateInput}
                                onChange={(e) => setManualRateInput(e.target.value)} className={input} />
                            <button type="button"
                                onClick={() => { const v = parseFloat(manualRateInput); if (v > 0) setManualExchangeRate(v); }}
                                className="bg-gray-900 hover:bg-black text-white font-bold text-xs px-4 rounded-xl">
                                Usar
                            </button>
                        </div>
                        {manualExchangeRate != null && (
                            <button type="button" onClick={() => setManualExchangeRate(null)} className="text-[11px] font-bold text-gray-400 hover:text-red-500">
                                Volver a tasa automática
                            </button>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}
