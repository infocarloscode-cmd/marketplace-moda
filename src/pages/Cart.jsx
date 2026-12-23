// src/pages/Cart.jsx

import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { IconoBolsa } from '../components/Iconos';
import Precio from '../components/Precio';

export default function Cart() {
    const { cart, removeFromCart, clearCart, totalPrice, totalItems, exchangeRate, exchangeRateStatus } = useCart();

    if (cart.length === 0) {
        return (
            <div className="max-w-md mx-4 sm:mx-auto text-center py-16 sm:py-20 space-y-5 bg-white border border-gray-100 rounded-3xl p-6 sm:p-8 shadow-xs my-8">
                <div className="w-20 h-20 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center mx-auto">
                    <IconoBolsa className="w-9 h-9" />
                </div>
                <div className="space-y-1">
                    <h2 className="text-2xl font-black text-gray-900">Tu carrito está vacío</h2>
                    <p className="text-gray-500 text-xs">Explora prendas locales únicas y agrégalas aquí.</p>
                </div>
                <Link
                    to="/"
                    className="inline-block bg-black text-white px-8 py-3.5 rounded-2xl font-extrabold text-sm hover:bg-gray-800 transition shadow-md active:scale-95"
                >
                    Descubrir Prendas
                </Link>
            </div>
        );
    }

    const finalTotal = totalPrice;

    return (
        <div className="max-w-5xl mx-auto space-y-6 sm:space-y-8 pb-12 px-4 sm:px-0">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-gray-200 pb-4">
                <div>
                    <h1 className="titular text-5xl sm:text-6xl">Tu bolsa</h1>
                    <p className="text-gray-500 text-xs mt-1">{totalItems} {totalItems === 1 ? 'prenda seleccionada' : 'prendas seleccionadas'}</p>
                </div>

                <button
                    onClick={clearCart}
                    className="self-start sm:self-auto text-xs font-bold text-red-500 hover:text-red-700 bg-red-50 hover:bg-red-100 px-3 py-1.5 rounded-xl transition"
                >
                    Vaciar Carrito
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
                {/* Lista de Prendas */}
                <div className="lg:col-span-2 space-y-4">
                    {cart.map((item) => (
                        <div
                            key={item.variantId}
                            className="bg-white border border-gray-100 rounded-2xl p-3 sm:p-4 shadow-xs flex items-center gap-3 sm:gap-4 hover:border-gray-200 transition"
                        >
                            <img
                                src={item.image}
                                alt={item.name}
                                className="w-16 h-20 sm:w-20 sm:h-24 object-cover rounded-xl bg-gray-100 shrink-0"
                            />

                            <div className="flex-1 min-w-0 space-y-1">
                                <span className="text-[10px] font-extrabold text-indigo-600 uppercase tracking-wider">
                                    {item.storeName}
                                </span>
                                <h3 className="font-bold text-gray-900 text-sm sm:text-base leading-snug line-clamp-2">{item.name}</h3>

                                <div className="flex items-center gap-2 sm:gap-3 text-xs text-gray-500 pt-1 flex-wrap">
                                    <span>Talla: <strong className="text-gray-900">{item.size || 'M'}</strong></span>
                                    <span>•</span>
                                    <span>Cant: <strong className="text-gray-900">{item.quantity}</strong></span>
                                </div>
                            </div>

                            <div className="text-right space-y-2 shrink-0">
                                <p className="text-sm sm:text-lg font-black text-gray-900"><Precio usd={item.price * item.quantity} /></p>
                                <button
                                    onClick={() => removeFromCart(item.variantId)}
                                    className="text-xs font-bold text-gray-400 hover:text-red-500 transition"
                                >
                                    Eliminar
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Resumen de la Orden */}
                <div className="space-y-5">
                    <div className="bg-white border border-gray-100 rounded-3xl p-6 shadow-xs space-y-5">
                        <h2 className="text-lg font-black text-gray-900 border-b pb-3">Resumen del Pedido</h2>

                        <div className="space-y-2 text-sm text-gray-600">
                            <div className="flex justify-between">
                                <span>Subtotal</span>
                                <Precio usd={totalPrice} enLinea className="font-bold text-gray-900" />
                            </div>

                            <div className="flex justify-between">
                                <span>Delivery</span>
                                <span className="text-xs font-extrabold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md">
                                    Según la distancia
                                </span>
                            </div>

                            <div className="flex justify-between text-lg font-black text-gray-900 pt-3 border-t">
                                <span>Subtotal prendas</span>
                                <Precio usd={finalTotal} />
                            </div>

                            <div className="flex justify-between text-xs font-bold text-gray-500 -mt-1">
                                <span>Tasa BCV del día</span>
                                <span>
                                    {exchangeRateStatus === 'loading' && 'Cargando tasa...'}
                                    {exchangeRateStatus === 'error' && exchangeRate == null && 'No disponible: precios en $'}
                                    {exchangeRate != null && `Bs ${exchangeRate.toLocaleString('es-VE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} por $1`}
                                </span>
                            </div>
                        </div>

                        <Link
                            to="/checkout"
                            className="block w-full bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-center py-3.5 rounded-2xl shadow-md shadow-indigo-100 transition active:scale-95 text-sm"
                        >
                            Procesar Compra →
                        </Link>
                    </div>

                    <div className="bg-indigo-50/60 border border-indigo-100 rounded-2xl p-4 text-xs text-indigo-900 flex items-start gap-3">
                        <span className="text-lg">💡</span>
                        <p>
                            Tus prendas vienen de tiendas verificadas de la zona. Nosotros las buscamos y te las llevamos a tu puerta; la tienda confirma la disponibilidad apenas haces el pedido.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}