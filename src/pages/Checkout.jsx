// src/pages/Checkout.jsx

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { formatBs } from '../utils/exchangeRate';
import Precio from '../components/Precio';
import { useCatalogo } from '../context/CatalogoContext';
import { calcularEnvio } from '../lib/tiempoEntrega';
import { crearPedido } from '../lib/datos';
import { MARCA, ZONAS, ENVIO, textoEnvio } from '../config/marca';

// Arma el texto del pedido para WhatsApp
function mensajePedido({ codigo, cliente, zona, items, subtotal, deliveryFee, total, bsTotal, metodoPago, envio }) {
    const lineas = items.map((i) => `• ${i.quantity} × ${i.name} (talla ${i.size}) — ${i.storeName} — $${(i.price * i.quantity).toFixed(2)}`);
    return [
        `🛍️ *Pedido ${codigo}* — ${MARCA.nombre}`,
        '',
        ...lineas,
        '',
        `Subtotal: $${subtotal.toFixed(2)}`,
        envio.nacional
            ? `Delivery (${zona.nombre}): a coordinar con la tienda`
            : `Delivery ${ENVIO[envio.tipo].nombre} (${Math.max(1, Math.round(envio.km))} km): $${deliveryFee.toFixed(2)}`,
        `*Total: $${total.toFixed(2)}*${bsTotal != null ? ` (Bs ${formatBs(bsTotal)})` : ''}`,
        `Pago: ${metodoPago === 'transfer' ? 'Pago Móvil / Transferencia' : 'Efectivo en la entrega'}`,
        '',
        `👤 ${cliente.nombre}`,
        `📞 ${cliente.telefono}`,
        `📍 ${zona.nombre}: ${cliente.direccion}`,
    ].join('\n');
}

export default function Checkout({ entrega }) {
    const navigate = useNavigate();
    const { cart, clearCart, exchangeRate, exchangeRateStatus, exchangeRateUpdatedAt } = useCart();
    const { recargar, tiendas } = useCatalogo();
    const [isCompleted, setIsCompleted] = useState(false);
    const [orderSummary, setOrderSummary] = useState(null);
    const [enviando, setEnviando] = useState(false);
    const [error, setError] = useState('');

    // Formulario de envío / datos del cliente
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        address: entrega?.direccion || '',
        city: entrega?.zonaId || ZONAS[0].id,
        paymentMethod: 'transfer',
        tipoEnvio: 'express',
    });

    // Cálculo de totales
    const zona = ZONAS.find((z) => z.id === formData.city) || ZONAS[0];
    const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    // Envío por distancia: recorrido desde cada tienda del pedido hasta el cliente.
    // Las coordenadas del cliente solo se usan si sigue siendo la misma zona que eligió en la portada.
    const tiendasPedido = tiendas.filter((t) => cart.some((i) => i.storeId === t.id));
    const destino = { ...(entrega?.zonaId === formData.city ? entrega : {}), zonaId: formData.city };
    const envio = calcularEnvio(tiendasPedido, destino, formData.tipoEnvio, subtotal);
    const opcionesEnvio = ['express', 'programada'].map((tipo) => calcularEnvio(tiendasPedido, destino, tipo, subtotal));
    const deliveryFee = subtotal > 0 ? envio.usd : 0;
    const total = subtotal + deliveryFee;

    // Congela la tasa apenas esté disponible, para que no cambie a mitad del checkout
    // (se toma la primera tasa disponible y se conserva aunque la tasa global cambie)
    const [tasaInicial] = useState(exchangeRate);
    const [primeraTasaRecibida, setPrimeraTasaRecibida] = useState(null);
    if (tasaInicial == null && primeraTasaRecibida == null && exchangeRate != null) {
        setPrimeraTasaRecibida(exchangeRate); // ajuste de estado durante el render (patrón recomendado por React)
    }
    const lockedRate = tasaInicial ?? primeraTasaRecibida;

    const bsTotal = lockedRate != null ? total * lockedRate : null;

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (cart.length === 0 || enviando) return;
        setError('');
        setEnviando(true);

        const cliente = { nombre: formData.name, telefono: formData.phone, direccion: formData.address };
        try {
            const { codigo } = await crearPedido({
                cliente,
                zona,
                metodoPago: formData.paymentMethod,
                tasa: lockedRate,
                envio: { tipo: formData.tipoEnvio, usd: deliveryFee, lat: destino.lat ?? null, lon: destino.lon ?? null },
                items: cart.map((i) => ({ productId: i.productId, variantId: i.variantId, quantity: i.quantity })),
            });

            const texto = mensajePedido({
                codigo, cliente, zona, items: cart, subtotal, deliveryFee, total, bsTotal, metodoPago: formData.paymentMethod, envio,
            });

            setOrderSummary({
                codigo,
                estimado: envio,
                total,
                bsTotal,
                rate: lockedRate,
                paymentMethod: formData.paymentMethod,
                whatsappUrl: MARCA.whatsappPedidos
                    ? `https://wa.me/${MARCA.whatsappPedidos}?text=${encodeURIComponent(texto)}`
                    : null,
            });
            setIsCompleted(true);
            clearCart();
            recargar(); // refresca el stock en el catálogo
        } catch (err) {
            setError(err.message || 'No se pudo crear el pedido. Intenta de nuevo.');
        } finally {
            setEnviando(false);
        }
    };

    // Si la compra se completó con éxito
    if (isCompleted) {
        return (
            <div className="max-w-xl mx-4 sm:mx-auto my-16 p-6 sm:p-8 bg-white rounded-3xl border border-gray-200 shadow-xl text-center space-y-6">
                <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center text-3xl mx-auto font-black">
                    ✓
                </div>
                <div className="space-y-2">
                    <h1 className="titular text-5xl">Pedido recibido</h1>
                    <p className="text-xs text-gray-500 font-medium">
                        La tienda está confirmando la disponibilidad. Te escribimos por WhatsApp para coordinar el pago y la entrega.
                    </p>
                </div>

                <div className="bg-gray-50 border border-gray-200 rounded-2xl p-4">
                    <p className="text-[10px] font-black uppercase tracking-wider text-gray-400">Tu código de pedido</p>
                    <p className="text-3xl font-black tracking-widest text-gray-900">{orderSummary?.codigo}</p>
                    <p className="text-[11px] text-gray-500 mt-1">Guárdalo: lo necesitas para seguir tu pedido y dejar tu reseña.</p>
                    <button
                        onClick={() => navigate(`/pedido?codigo=${orderSummary?.codigo}`)}
                        className="mt-2 text-xs font-black text-indigo-600 hover:underline"
                    >
                        Seguir mi pedido →
                    </button>
                </div>

                {orderSummary?.estimado && (
                    <div className="bg-hueso rounded-2xl p-4 text-left">
                        <p className="text-[11px] font-bold uppercase tracking-wider text-gray-500">Tiempo estimado de entrega</p>
                        {orderSummary.estimado.nacional || orderSummary.estimado.tipo === 'programada' ? (
                            <p className="text-sm font-semibold text-tinta mt-1">{orderSummary.estimado.texto}</p>
                        ) : (
                            <>
                                <p className="text-3xl font-black text-tinta mt-1">{orderSummary.estimado.texto}</p>
                                <p className="text-[12px] text-gray-500 mt-1">
                                    Desde que la tienda confirma tu pedido · unos {Math.max(1, Math.round(orderSummary.estimado.km))} km de la tienda a tu dirección
                                </p>
                            </>
                        )}
                    </div>
                )}

                {orderSummary?.whatsappUrl && (
                    <a
                        href={orderSummary.whatsappUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="block w-full bg-emerald-500 hover:bg-emerald-600 text-white text-sm font-black py-3.5 rounded-xl transition"
                    >
                        Enviar pedido por WhatsApp 💬
                    </a>
                )}

                {orderSummary?.paymentMethod === 'transfer' && (
                    <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-4 space-y-1">
                        <p className="text-[10px] font-black uppercase tracking-wider text-indigo-500">Monto a transferir por Pago Móvil</p>
                        <p className="text-3xl font-black text-indigo-900">
                            {orderSummary.bsTotal != null ? `Bs ${formatBs(orderSummary.bsTotal)}` : 'Tasa no disponible'}
                        </p>
                        {orderSummary.rate != null && (
                            <p className="text-[10px] text-indigo-400 font-bold">
                                (${orderSummary.total.toFixed(2)} · tasa Bs {formatBs(orderSummary.rate)})
                            </p>
                        )}
                    </div>
                )}

                <button
                    onClick={() => navigate('/')}
                    className="w-full bg-black text-white text-xs font-black py-3.5 rounded-xl hover:bg-gray-800 transition"
                >
                    Volver a la Tienda
                </button>
            </div>
        );
    }

    // Si el carrito está vacío
    if (!cart || cart.length === 0) {
        return (
            <div className="max-w-xl mx-4 sm:mx-auto my-16 p-6 sm:p-8 bg-white rounded-3xl border border-gray-200 text-center space-y-4">
                <p className="text-gray-500 font-bold text-sm">No tienes prendas en tu carrito para procesar.</p>
                <button
                    onClick={() => navigate('/')}
                    className="bg-indigo-600 text-white text-xs font-bold px-5 py-2.5 rounded-xl hover:bg-indigo-700 transition"
                >
                    ← Ir a Explorar Prendas
                </button>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto p-4 sm:p-6 md:p-8">

            {/* BOTÓN VOLVER */}
            <button
                onClick={() => navigate('/cart')}
                className="mb-6 inline-flex items-center gap-2 text-xs font-bold text-gray-600 hover:text-black transition"
            >
                ← Volver al Carrito
            </button>

            <h1 className="titular text-5xl md:text-6xl mb-6 sm:mb-8">
                Finalizar compra
            </h1>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">

                {/* FORMULARIO DE DATOS */}
                <form onSubmit={handleSubmit} className="lg:col-span-7 bg-white p-4 sm:p-6 rounded-3xl border border-gray-200 shadow-sm space-y-6">
                    <h2 className="text-base font-black text-gray-900 border-b border-gray-100 pb-3">
                        1. Datos de Entrega
                    </h2>

                    <div className="space-y-4 text-xs font-medium">
                        <div>
                            <label className="block text-gray-700 mb-1 font-bold">Nombre Completo</label>
                            <input
                                type="text"
                                name="name"
                                required
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="Ej. María García"
                                className="w-full p-3 rounded-xl border border-gray-200 focus:outline-none focus:border-indigo-500 text-gray-900 bg-gray-50"
                            />
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-gray-700 mb-1 font-bold">Teléfono / WhatsApp</label>
                                <input
                                    type="tel"
                                    name="phone"
                                    required
                                    value={formData.phone}
                                    onChange={handleChange}
                                    placeholder="+58 412 0000000"
                                    className="w-full p-3 rounded-xl border border-gray-200 focus:outline-none focus:border-indigo-500 text-gray-900 bg-gray-50"
                                />
                            </div>

                            <div>
                                <label className="block text-gray-700 mb-1 font-bold">Zona de Entrega</label>
                                <select
                                    name="city"
                                    value={formData.city}
                                    onChange={handleChange}
                                    className="w-full p-3 rounded-xl border border-gray-200 focus:outline-none focus:border-indigo-500 text-gray-900 bg-gray-50"
                                >
                                    {ZONAS.map((z) => (
                                        <option key={z.id} value={z.id}>
                                            {z.nombre} — {textoEnvio(z)} · {z.tiempo}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        <div>
                            <label className="block text-gray-700 mb-1 font-bold">Dirección Exacta / Referencia</label>
                            <textarea
                                name="address"
                                required
                                rows="3"
                                value={formData.address}
                                onChange={handleChange}
                                placeholder="Escribe calle, número de casa, local o punto de referencia..."
                                className="w-full p-3 rounded-xl border border-gray-200 focus:outline-none focus:border-indigo-500 text-gray-900 bg-gray-50"
                            />
                        </div>

                        {!envio.nacional && (
                            <div>
                                <p className="block text-gray-700 mb-1 font-bold">Tipo de entrega</p>
                                <div className="grid sm:grid-cols-2 gap-2">
                                    {opcionesEnvio.map((o) => (
                                        <label key={o.tipo}
                                            className={`cursor-pointer rounded-xl border p-3 transition ${formData.tipoEnvio === o.tipo ? 'border-indigo-500 bg-indigo-50' : 'border-gray-200 bg-gray-50 hover:border-gray-300'}`}>
                                            <input type="radio" name="tipoEnvio" value={o.tipo} checked={formData.tipoEnvio === o.tipo}
                                                onChange={handleChange} className="sr-only" />
                                            <span className="flex items-baseline justify-between gap-2">
                                                <span className="font-black text-gray-900">{ENVIO[o.tipo].nombre}</span>
                                                <span className="font-black text-gray-900">{o.gratis ? 'Gratis' : `$${o.usd.toFixed(2)}`}</span>
                                            </span>
                                            <span className="block text-[12px] text-gray-500 mt-0.5">
                                                {o.tipo === 'express' ? `${ENVIO.express.detalle} · ${o.texto}` : ENVIO.programada.entrega}
                                            </span>
                                        </label>
                                    ))}
                                </div>
                                <p className="text-[11px] text-gray-500 mt-1.5">
                                    Recorrido aprox. {Math.max(1, Math.round(envio.km))} km
                                    {tiendasPedido.length > 1 ? ` (recoge en ${tiendasPedido.length} tiendas)` : ''}. El precio depende de la distancia.
                                </p>
                            </div>
                        )}
                    </div>

                    <h2 className="text-base font-black text-gray-900 border-b border-gray-100 pb-3 pt-2">
                        2. Método de Pago
                    </h2>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                        <label className={`p-3 rounded-xl border cursor-pointer flex items-center gap-2 font-bold transition ${formData.paymentMethod === 'transfer' ? 'border-indigo-600 bg-indigo-50 text-indigo-900' : 'border-gray-200'}`}>
                            <input
                                type="radio"
                                name="paymentMethod"
                                value="transfer"
                                checked={formData.paymentMethod === 'transfer'}
                                onChange={handleChange}
                            />
                            <span>Transferencia / Pago Móvil</span>
                        </label>

                        <label className={`p-3 rounded-xl border cursor-pointer flex items-center gap-2 font-bold transition ${formData.paymentMethod === 'cash' ? 'border-indigo-600 bg-indigo-50 text-indigo-900' : 'border-gray-200'}`}>
                            <input
                                type="radio"
                                name="paymentMethod"
                                value="cash"
                                checked={formData.paymentMethod === 'cash'}
                                onChange={handleChange}
                            />
                            <span>Efectivo en Entrega</span>
                        </label>
                    </div>

                    {formData.paymentMethod === 'transfer' && (
                        <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-4 space-y-1">
                            <p className="text-[10px] font-black uppercase tracking-wider text-indigo-500">Monto a transferir por Pago Móvil</p>
                            {exchangeRateStatus === 'loading' && (
                                <p className="text-sm font-bold text-indigo-400">Cargando tasa de cambio...</p>
                            )}
                            {exchangeRateStatus === 'error' && bsTotal == null && (
                                <p className="text-sm font-bold text-red-500">No se pudo obtener la tasa. Intentá de nuevo o coordina el monto con la tienda.</p>
                            )}
                            {bsTotal != null && (
                                <>
                                    <p className="text-3xl font-black text-indigo-900">Bs {formatBs(bsTotal)}</p>
                                    <p className="text-[10px] text-indigo-400 font-bold">
                                        Tasa BCV: Bs {formatBs(lockedRate)} por $1
                                        {exchangeRateUpdatedAt && ` · actualizada ${new Date(exchangeRateUpdatedAt).toLocaleDateString('es-VE')}`}
                                    </p>
                                </>
                            )}
                        </div>
                    )}

                    {error && (
                        <p className="text-xs font-bold text-rose-600 bg-rose-50 border border-rose-100 rounded-xl p-3">{error}</p>
                    )}

                    <button
                        type="submit"
                        disabled={enviando}
                        className="w-full bg-indigo-600 text-white font-black text-sm py-4 rounded-xl hover:bg-indigo-700 transition shadow-lg shadow-indigo-200 disabled:opacity-60"
                    >
                        {enviando
                            ? 'Creando pedido…'
                            : `Confirmar Pedido ($${total.toFixed(2)}${formData.paymentMethod === 'transfer' && bsTotal != null ? ` · Bs ${formatBs(bsTotal)}` : ''}) 🚀`}
                    </button>
                </form>

                {/* RESUMEN DEL PEDIDO */}
                <div className="lg:col-span-5 space-y-6">
                    <div className="bg-white p-6 rounded-3xl border border-gray-200 shadow-sm space-y-4">
                        <h2 className="text-base font-black text-gray-900 border-b border-gray-100 pb-3">
                            Resumen del Carrito
                        </h2>

                        <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
                            {cart.map((item) => (
                                <div key={item.variantId} className="flex items-center gap-3 border-b border-gray-50 pb-3">
                                    <img src={item.image} alt={item.name} className="w-12 h-12 rounded-xl object-cover" />
                                    <div className="flex-1 min-w-0">
                                        <h4 className="text-xs font-bold text-gray-900 truncate">{item.name}</h4>
                                        <p className="text-[10px] text-gray-500">Talla {item.size} · Cantidad: {item.quantity}</p>
                                    </div>
                                    <Precio usd={item.price * item.quantity} className="text-xs font-black text-gray-900" />
                                </div>
                            ))}
                        </div>

                        <div className="border-t border-gray-100 pt-3 space-y-1.5 text-xs">
                            <div className="flex justify-between text-gray-600 font-medium">
                                <span>Subtotal</span>
                                <Precio usd={subtotal} enLinea />
                            </div>
                            <div className="flex justify-between text-gray-600 font-medium">
                                <span>Delivery ({envio.nacional ? zona.nombre : `${ENVIO[envio.tipo].nombre} · ${Math.max(1, Math.round(envio.km))} km`})</span>
                                {zona.aCoordinar ? <span>A coordinar</span> : <Precio usd={deliveryFee} enLinea />}
                            </div>
                            <div className="flex justify-between text-sm font-black text-gray-900 pt-2 border-t border-gray-100">
                                <span>Total a Pagar</span>
                                <span>{bsTotal != null ? `Bs ${formatBs(bsTotal)}` : `$${total.toFixed(2)}`}</span>
                            </div>
                            {bsTotal != null && (
                                <div className="flex justify-between text-gray-500 font-bold">
                                    <span>En dólares · tasa BCV {formatBs(lockedRate)}</span>
                                    <span>${total.toFixed(2)}</span>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

            </div>

        </div>
    );
}